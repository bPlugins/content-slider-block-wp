<?php
/**
 * Admin-side requests: the Settings page (AJAX), the options move, and the "create a page" link
 * from the dashboard.
 *
 * @package CSB
 */

/**
 * Each takes input from the request, so each is gated by a nonce and a capability.
 */
class AdminTest extends WP_Ajax_UnitTestCase {

	/**
	 * The Black Friday banner and its dismissal handler are gone.
	 */
	public function test_no_sale_banner_dismissal() {
		$this->assertFalse( has_action( 'wp_ajax_csb_dismiss_bfcm_banner' ) );
		$this->assertArrayNotHasKey( 'bfcmDismissed', CSB\Options::defaults() );
	}

	/**
	 * Runs an AJAX action and returns its decoded JSON answer (null when it died without one).
	 *
	 * @param string $action AJAX action.
	 * @return array|null
	 */
	private function ajax( $action ) {
		try {
			$this->_handleAjax( $action );
		} catch ( WPAjaxDieContinueException $e ) {
			unset( $e );
		} catch ( WPAjaxDieStopException $e ) {
			unset( $e );
		}
		$response = json_decode( $this->_last_response, true );
		$this->_last_response = '';
		return is_array( $response ) ? $response : null;
	}

	/**
	 * Both Settings switches need their nonce and manage_options, and an administrator turns them on and off.
	 */
	public function test_settings_need_nonce_and_capability() {
		foreach ( [ 'csbSaveUninstallOption' => 'deleteDataOnUninstall', 'csbSaveGoogleFonts' => 'googleFonts' ] as $action => $key ) {
			wp_set_current_user( self::factory()->user->create( [ 'role' => 'administrator' ] ) );
			$_POST['enabled'] = 'true';
			$_POST['nonce']   = 'not-a-nonce';
			$response         = $this->ajax( $action );
			$this->assertEmpty( $response['success'] ?? false, "$action: a bad nonce is refused" );
			$this->assertFalse( CSB\Options::getOptions()[ $key ] );

			wp_set_current_user( self::factory()->user->create( [ 'role' => 'subscriber' ] ) );
			$_POST['nonce'] = wp_create_nonce( $action );
			$response       = $this->ajax( $action );
			$this->assertFalse( $response['success'], "$action: a subscriber is refused" );
			$this->assertFalse( CSB\Options::getOptions()[ $key ] );

			wp_set_current_user( self::factory()->user->create( [ 'role' => 'administrator' ] ) );
			$_POST['nonce'] = wp_create_nonce( $action );
			$response       = $this->ajax( $action );
			$this->assertTrue( $response['success'] );
			$this->assertTrue( CSB\Options::getOptions()[ $key ] );

			$_POST['enabled'] = 'false';
			$this->ajax( $action );
			$this->assertFalse( CSB\Options::getOptions()[ $key ] );
		}
	}

	/**
	 * The options of earlier versions move into csbOptions once, and the old rows are deleted.
	 */
	public function test_legacy_options_move_into_csbOptions() {
		delete_option( 'csbOptions' );
		update_option( 'csb_options', [ 'delete_data_on_uninstall' => true, 'bfcm_2026_dismissed' => [ 5, '7', 5 ] ] );
		update_option( 'csb_user_type', 'pro' );

		$options = CSB\Options::getOptions();
		$this->assertTrue( $options['deleteDataOnUninstall'] );
		$this->assertFalse( $options['googleFonts'] );
		$this->assertArrayNotHasKey( 'bfcmDismissed', $options, 'The banner dismissals are dropped' );
		$this->assertFalse( get_option( 'csb_options' ) );
		$this->assertFalse( get_option( 'csb_user_type' ) );
		$this->assertIsArray( get_option( 'csbOptions' ) );
	}

	/**
	 * The dashboard's "create a page" link fills the title and content only with its nonce, for a user
	 * who can edit pages, and the content goes through wp_kses_post().
	 */
	public function test_default_title_and_content_need_the_nonce() {
		$post = (object) [ 'post_type' => 'page' ];

		wp_set_current_user( self::factory()->user->create( [ 'role' => 'subscriber' ] ) );
		$_GET['title']   = 'Slider page';
		$_GET['content'] = '<!-- wp:csb/content-slider-block /-->';
		$_GET['nonce']   = wp_create_nonce( 'csbCreatePage' );
		$this->assertSame( '', apply_filters( 'default_title', '', $post ), 'A user who cannot edit pages gets nothing' );
		$this->assertSame( '', apply_filters( 'default_content', '', $post ) );

		wp_set_current_user( self::factory()->user->create( [ 'role' => 'editor' ] ) );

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
