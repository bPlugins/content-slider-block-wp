<?php
/**
 * Plugin Name: Content Slider Block Pro (CI stub)
 * Description: Stands in for the private Pro plugin in tests/ci/coexist.sh: the free plugin must stay idle while a plugin at content-slider-block-pro/plugin.php is active.
 * Version: 0.0.0
 *
 * The free plugin.php detects Pro by `function_exists( 'csb_fs' )` (Pro's full Freemius SDK defines it) and
 * then only calls csb_fs()->set_basename(). This stub defines the same function, with that one method.
 *
 * @package CSB
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! function_exists( 'csb_fs' ) ) {
	/**
	 * Stand-in for Pro's Freemius instance.
	 *
	 * @return object
	 */
	function csb_fs() {
		static $fs = null;
		if ( null === $fs ) {
			$fs = new class() {
				/**
				 * Freemius records which copy is the premium one; nothing to do here.
				 *
				 * @param bool   $is_premium Whether the calling copy is premium.
				 * @param string $file       Main file of the calling copy.
				 */
				public function set_basename( $is_premium, $file ) {} // phpcs:ignore Generic.CodeAnalysis.UnusedFunctionParameter

				/**
				 * Pro with a licence.
				 *
				 * @return bool
				 */
				public function can_use_premium_code() {
					return true;
				}
			};
		}
		return $fs;
	}
}
