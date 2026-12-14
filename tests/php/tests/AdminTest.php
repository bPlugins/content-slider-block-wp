<?php
/**
 * Admin-side requests: the banner dismissal (AJAX) and the "create a page" link from the dashboard.
 *
 * @package CSB
 */

/**
 * Both take input from the request, so both are gated by a nonce.
 */
class AdminTest extends WP_Ajax_UnitTestCase {

	/**
	 * Runs the dismissal handler and returns whether it answered with success.
	 *
	 * @return bool|null Null when the request was refused before an answer.
	 */
	private function dismiss() {
		try {
			$this->_handleAjax( 'csb_dismiss_bfcm_banner' );
		} catch ( WPAjaxDieContinueException $e ) {
			unset( $e );
		} catch ( WPAjaxDieStopException $e ) {
			return null;
		}
		$response = json_decode( $this->_last_response, true );
		return is_array( $response ) ? ! empty( $response['success'] ) : null;
	}

	/**
	 * Without a valid nonce the request is refused and nothing is stored.
	 */
	public function test_dismiss_requires_nonce() {
		wp_set_current_user( self::factory()->user->create( [ 'role' => 'subscriber' ] ) );

		$_POST['nonce'] = 'not-a-nonce';
		$this->assertNotTrue( $this->dismiss() );
		$this->assertFalse( CSBPlugin::isBFCMPromotionDismissed() );
		$this->assertSame( [], get_option( 'csb_options', [] ) );
	}

	/**
	 * With a valid nonce the banner is dismissed for the current user only.
	 */
	public function test_dismiss_is_per_user() {
		$other = self::factory()->user->create( [ 'role' => 'administrator' ] );
		$user  = self::factory()->user->create( [ 'role' => 'subscriber' ] );
		wp_set_current_user( $user );

		$_POST['nonce'] = wp_create_nonce( 'csb_dismiss_bfcm' );
		$this->assertTrue( $this->dismiss() );

		$this->assertTrue( CSBPlugin::isBFCMPromotionDismissed( $user ) );
		$this->assertFalse( CSBPlugin::isBFCMPromotionDismissed( $other ) );
		$this->assertSame( [ $user ], get_option( 'csb_options' )['bfcm_2026_dismissed'] );
	}

	/**
	 * The dashboard's "create a page" link fills the title and content only with its nonce, and the
	 * content goes through wp_kses_post().
	 */
	public function test_default_title_and_content_need_the_nonce() {
		$post = (object) [ 'post_type' => 'page' ];

		$_GET['title']   = 'Slider page';
		$_GET['content'] = '<!-- wp:csb/content-slider-block /--><script>alert(1)</script>';
		$_GET['nonce']   = 'not-a-nonce';
		$this->assertSame( '', apply_filters( 'default_title', '', $post ) );
		$this->assertSame( '', apply_filters( 'default_content', '', $post ) );

		$_GET['nonce'] = wp_create_nonce( 'csbCreatePage' );
		$this->assertSame( 'Slider page', apply_filters( 'default_title', '', $post ) );
		$content = apply_filters( 'default_content', '', $post );
		$this->assertStringContainsString( '<!-- wp:csb/content-slider-block /-->', $content );
		$this->assertStringNotContainsString( '<script', $content );

		$this->assertSame( '', apply_filters( 'default_title', '', (object) [ 'post_type' => 'post' ] ), 'Pages only' );

		unset( $_GET['title'], $_GET['content'], $_GET['nonce'] );
	}
}
