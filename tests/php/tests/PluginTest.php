<?php
/**
 * Plugin bootstrap: constants, version, block category, plugin-list link, admin menu and assets.
 *
 * @package CSB
 */

/**
 * Loads the plugin the way WordPress does and checks what it hooks in.
 */
class PluginTest extends WP_UnitTestCase {

	/**
	 * Version from the plugin header.
	 *
	 * @return string
	 */
	private function headerVersion() {
		return get_file_data( CSB_DIR_PATH . 'plugin.php', [ 'Version' => 'Version' ] )['Version'];
	}

	/**
	 * The constants every other file relies on, and the files register_block_type() reads.
	 */
	public function test_constants() {
		$this->assertTrue( defined( 'CSB_VERSION' ) );
		$this->assertTrue( defined( 'CSB_DIR_URL' ) );
		$this->assertTrue( defined( 'CSB_DIR_PATH' ) );
		$this->assertTrue( class_exists( 'CSBPlugin' ) );
		$this->assertTrue( class_exists( 'CSBSanitizer' ) );
		$this->assertFileExists( CSB_DIR_PATH . 'plugin.php' );
		$this->assertFileExists( CSB_DIR_PATH . 'build/block.json' );
		$this->assertFileExists( CSB_DIR_PATH . 'build/render.php' );
	}

	/**
	 * The CSB_VERSION define (it cache-busts the assets), block.json and readme.txt carry the header's version.
	 * The define is read from the file: with WP_DEBUG on, as in the test suite, the plugin swaps it for time().
	 */
	public function test_version_define_block_json_and_readme_match_header() {
		$header = $this->headerVersion();
		$main   = file_get_contents( CSB_DIR_PATH . 'plugin.php' ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
		$readme = file_get_contents( CSB_DIR_PATH . 'readme.txt' ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
		$block  = json_decode( file_get_contents( CSB_DIR_PATH . 'build/block.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents

		$this->assertMatchesRegularExpression( '/^\d+\.\d+\.\d+$/', $header );
		$this->assertSame( 1, preg_match( "/define\(\s*'CSB_VERSION'[^;]*'(\d+\.\d+\.\d+)'/", $main, $m ), 'CSB_VERSION carries a version literal' );
		$this->assertSame( $header, $m[1], 'CSB_VERSION' );
		$this->assertSame( 1, preg_match( '/^Stable tag:\s*(\S+)/mi', $readme, $s ) );
		$this->assertSame( $header, $s[1], 'readme.txt Stable tag' );
		$this->assertSame( $header, $block['version'], 'build/block.json version' );
	}

	/**
	 * The block's own inserter category comes first; core categories stay.
	 */
	public function test_block_category() {
		$categories = apply_filters( 'block_categories_all', [ [ 'slug' => 'text', 'title' => 'Text' ] ], null );

		$this->assertSame( 'CSBlock', $categories[0]['slug'] );
		$this->assertContains( 'text', array_column( $categories, 'slug' ), 'Core categories are kept' );
	}

	/**
	 * "Help & Demos" is added to this plugin's row only.
	 */
	public function test_plugin_action_link() {
		$basename = plugin_basename( CSB_DIR_PATH . 'plugin.php' );
		$links    = apply_filters( 'plugin_action_links', [], $basename );

		$this->assertArrayHasKey( 'help-and-demos', $links );
		$this->assertStringContainsString( 'page=content-slider-block', $links['help-and-demos'] );
		$this->assertSame( [], apply_filters( 'plugin_action_links', [], 'other/other.php' ), 'Only this plugin gets the link' );
	}

	/**
	 * The dashboard lives under Tools and needs manage_options.
	 */
	public function test_dashboard_menu_under_tools() {
		global $submenu;

		wp_set_current_user( self::factory()->user->create( [ 'role' => 'administrator' ] ) );
		do_action( 'admin_menu' );

		$pages = array_column( $submenu['tools.php'] ?? [], 1, 2 );
		$this->assertArrayHasKey( 'content-slider-block', $pages, 'Tools > Content Slider is registered' );
		$this->assertSame( 'manage_options', $pages['content-slider-block'] );
	}

	/**
	 * The dashboard bundle loads on the plugin's own admin page only (guideline 11).
	 */
	public function test_dashboard_assets_only_on_own_page() {
		wp_dequeue_script( 'csb-admin-dashboard' );
		wp_dequeue_style( 'csb-admin-dashboard' );

		// The plugin's own callback only: core's admin_enqueue_scripts callbacks need a full admin screen.
		$callback = null;
		foreach ( $GLOBALS['wp_filter']['admin_enqueue_scripts']->callbacks as $callbacks ) {
			foreach ( $callbacks as $entry ) {
				if ( is_array( $entry['function'] ) && $entry['function'][0] instanceof CSBPlugin ) {
					$callback = $entry['function'];
				}
			}
		}
		$this->assertIsCallable( $callback, 'CSBPlugin hooks admin_enqueue_scripts' );

		call_user_func( $callback, 'index.php' );
		$this->assertFalse( wp_script_is( 'csb-admin-dashboard', 'enqueued' ), 'Not on the Dashboard' );

		call_user_func( $callback, 'tools_page_content-slider-block' );
		$this->assertTrue( wp_script_is( 'csb-admin-dashboard', 'enqueued' ) );
		$this->assertTrue( wp_style_is( 'csb-admin-dashboard', 'enqueued' ) );
	}

	/**
	 * The free build runs on Freemius Lite, which never reports a licence.
	 */
	public function test_free_build_runs_on_freemius_lite() {
		$this->assertTrue( function_exists( 'csb_fs' ) );
		$this->assertInstanceOf( 'BPluginsFSLite', csb_fs() );
		$this->assertFalse( csb_fs()->can_use_premium_code() );
		$this->assertFileDoesNotExist( CSB_DIR_PATH . 'vendor/freemius/start.php', 'The full Freemius SDK is Pro-only' );
	}
}
