<?php
/**
 * Block registration and the server-rendered wrapper.
 *
 * @package CSB
 */

/**
 * The slider is drawn by React (build/view.js); the server prints the wrapper with the block's
 * attributes as JSON. Those attributes come from post content, so what render.php prints is pinned here.
 */
class BlocksTest extends WP_UnitTestCase {

	/**
	 * Renders one slider block and returns its HTML.
	 *
	 * @param array $attrs Block attributes.
	 * @return string
	 */
	private function render( $attrs = [] ) {
		// An empty array would serialise as "[]", which is not valid block markup.
		$json = $attrs ? serialize_block_attributes( $attrs ) . ' ' : '';

		return do_blocks( '<!-- wp:csb/content-slider-block ' . $json . '/-->' );
	}

	/**
	 * Reads the data-attributes JSON printed with single quotes.
	 *
	 * @param string $html HTML.
	 * @return array
	 */
	private function dataAttributes( $html ) {
		$this->assertSame( 1, preg_match( "/data-attributes='([^']*)'/", $html, $m ), 'data-attributes is printed' );
		$data = json_decode( html_entity_decode( $m[1], ENT_QUOTES ), true );
		$this->assertIsArray( $data );
		return $data;
	}

	/**
	 * One dynamic block, named as in block.json, rendered by render.php.
	 */
	public function test_block_is_registered() {
		$meta  = json_decode( file_get_contents( CSB_DIR_PATH . 'build/block.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
		$block = WP_Block_Type_Registry::get_instance()->get_registered( $meta['name'] );

		$this->assertSame( 'csb/content-slider-block', $meta['name'] );
		$this->assertInstanceOf( WP_Block_Type::class, $block );
		$this->assertTrue( $block->is_dynamic(), 'csb/content-slider-block renders through render.php' );
		$this->assertSame( 'CSBlock', $block->category );
		$this->assertArrayHasKey( 'slides', $block->attributes );
		$this->assertArrayHasKey( 'effect', $block->attributes );
	}

	/**
	 * With default attributes the wrapper carries the block class, a unique id and the default slides.
	 */
	public function test_renders_with_default_attributes() {
		$html = $this->render();

		$this->assertStringContainsString( 'wp-block-csb-content-slider-block', $html );
		$this->assertMatchesRegularExpression( "/id='csbContentSlider-\d+'/", $html );

		$attributes = $this->dataAttributes( $html );
		$this->assertNotEmpty( $attributes['slides'], 'The default slides are sent to the view script' );
		$this->assertSame( 'Slide Title 1', $attributes['slides'][0]['title'] );
		$this->assertSame( 'slide', $attributes['effect'] );
		$this->assertSame( '_blank', $attributes['linkTarget'] );
	}

	/**
	 * Two sliders on one page never share an id.
	 */
	public function test_ids_are_unique() {
		preg_match_all( "/id='(csbContentSlider-\d+)'/", $this->render() . $this->render(), $m );

		$this->assertCount( 2, $m[1] );
		$this->assertNotSame( $m[1][0], $m[1][1] );
	}

	/**
	 * A Contributor can save any attribute value. Markup in slide text is cut down to inline HTML,
	 * script links are dropped, and nothing can close the attribute or open a tag.
	 */
	public function test_attributes_are_sanitized_and_escaped() {
		$html = $this->render(
			[
				'slides'    => [
					[
						'title'       => '"><script>alert(1)</script>Title',
						'description' => '<img src=x onerror=alert(2)><b>bold</b>',
						'btnText'     => "'><svg onload=alert(3)>",
						'btnLink'     => 'javascript:alert(4)',
						'background'  => [ 'image' => [ 'url' => 'javascript:alert(5)' ] ],
						'position'    => 'top left;}</style><script>alert(6)</script>',
					],
				],
				'sliderBG'  => [ 'image' => [ 'url' => 'javascript:alert(7)' ] ],
				'sliderWidth' => '100%;}</style><script>alert(8)</script>',
				'effect'    => '"><script>alert(9)</script>',
				'linkTarget' => '_top"><script>',
			]
		);

		$this->assertStringNotContainsString( '<script', $html );
		$this->assertStringNotContainsString( '<img', $html );
		$this->assertStringNotContainsString( '<svg', $html );
		$this->assertSame( 1, substr_count( $html, "data-attributes='" ), 'The JSON cannot close the attribute' );

		$attributes = $this->dataAttributes( $html );
		$slide      = $attributes['slides'][0];
		$this->assertStringNotContainsString( '<script', $slide['title'] );
		$this->assertStringContainsString( 'Title', $slide['title'] );
		$this->assertStringNotContainsString( 'onerror', $slide['description'] );
		$this->assertStringContainsString( '<b>bold</b>', $slide['description'], 'Inline HTML is kept' );
		$this->assertStringNotContainsString( 'onload', $slide['btnText'] );
		$this->assertSame( '', $slide['btnLink'], 'A javascript: link is dropped' );
		$this->assertSame( '', $slide['background']['image']['url'] );
		$this->assertSame( 'center center', $slide['position'] );
		$this->assertSame( '', $attributes['sliderBG']['image']['url'] );
		$this->assertDoesNotMatchRegularExpression( '/[<>;{}]/', $attributes['sliderWidth'], 'A CSS value cannot end its rule or the <style> element' );
		$this->assertSame( 'slide', $attributes['effect'], 'An unknown effect falls back to the default' );
		$this->assertSame( '_blank', $attributes['linkTarget'] );
	}

	/**
	 * Slide positions: elementPositions is kept only as a boolean, child offsets only as numbers.
	 */
	public function test_slide_positions_are_sanitized() {
		$attributes = $this->dataAttributes(
			$this->render(
				[
					'slides' => [
						[
							'title'            => 'One',
							'elementPositions' => true,
							'childPositions'   => [
								[ 'top' => 11, 'right' => '20.5', 'bottom' => 'x;}', 'left' => 5.8 ],
								'not an array',
							],
						],
						[
							'title'            => 'Two',
							'elementPositions' => '1;}</style>',
							'customPosition'   => 'yes',
						],
					],
				]
			)
		);

		$this->assertTrue( $attributes['slides'][0]['elementPositions'] );
		$this->assertSame( [ 'top' => 11, 'right' => 20.5, 'left' => 5.8 ], $attributes['slides'][0]['childPositions'][0] );
		$this->assertSame( [], $attributes['slides'][0]['childPositions'][1] );
		$this->assertFalse( $attributes['slides'][1]['elementPositions'], 'Anything but true turns the flag off' );
		$this->assertFalse( $attributes['slides'][1]['customPosition'] );
	}
}
