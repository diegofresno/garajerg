<?php
/**
 * Garaje RG Theme Functions
 */

define('GARAJE_RG_VERSION', '1.0.0');
define('GARAJE_RG_DIR', get_template_directory());
define('GARAJE_RG_URI', get_template_directory_uri());

/**
 * Theme Setup
 */
function garaje_rg_setup() {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', ['search-form', 'comment-form', 'comment-list', 'gallery', 'caption']);
    add_theme_support('custom-logo', [
        'height'      => 60,
        'width'       => 200,
        'flex-height' => true,
        'flex-width'  => true,
    ]);

    register_nav_menus([
        'primary' => __('Menú Principal', 'garaje-rg'),
        'footer'  => __('Menú Footer', 'garaje-rg'),
    ]);
}
add_action('after_setup_theme', 'garaje_rg_setup');

/**
 * Enqueue Styles & Scripts
 */
function garaje_rg_scripts() {
    // Google Fonts - Inter + Outfit
    wp_enqueue_style(
        'garaje-rg-fonts',
        'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Outfit:wght@400;500;600;700;800;900&display=swap',
        [],
        null
    );

    // Main CSS
    wp_enqueue_style(
        'garaje-rg-main',
        GARAJE_RG_URI . '/assets/css/main.css',
        ['garaje-rg-fonts'],
        GARAJE_RG_VERSION
    );

    // Main JS
    wp_enqueue_script(
        'garaje-rg-main',
        GARAJE_RG_URI . '/assets/js/main.js',
        [],
        GARAJE_RG_VERSION,
        true
    );
}
add_action('wp_enqueue_scripts', 'garaje_rg_scripts');

/**
 * Custom Walker for Premium Navigation
 */
class Garaje_RG_Walker_Nav extends Walker_Nav_Menu {
    function start_lvl(&$output, $depth = 0, $args = null) {
        $output .= '<ul class="nav-submenu">';
    }

    function end_lvl(&$output, $depth = 0, $args = null) {
        $output .= '</ul>';
    }

    function start_el(&$output, $item, $depth = 0, $args = null, $id = 0) {
        $classes = implode(' ', $item->classes ?? []);
        $has_children = in_array('menu-item-has-children', $item->classes ?? []);

        $output .= '<li class="nav-item ' . esc_attr($classes) . '">';
        $output .= '<a href="' . esc_url($item->url) . '" class="nav-link">';
        $output .= esc_html($item->title);

        if ($has_children && $depth === 0) {
            $output .= '<svg class="nav-chevron" width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1L5 5L9 1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        }

        $output .= '</a>';
    }

    function end_el(&$output, $item, $depth = 0, $args = null) {
        $output .= '</li>';
    }
}

/**
 * Allow SVG uploads
 */
function garaje_rg_mime_types($mimes) {
    $mimes['svg'] = 'image/svg+xml';
    $mimes['webp'] = 'image/webp';
    return $mimes;
}
add_filter('upload_mimes', 'garaje_rg_mime_types');
