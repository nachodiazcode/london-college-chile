/** Personalizador del tema. Solo se abre después de iniciar sesión en WordPress. */
const WP_CUSTOMIZER = 'http://127.0.0.1:8080/wp-admin/customize.php?autofocus[panel]=lc_panel'

/** Puerta de entrada: wp-login.php. Tras entrar, WordPress abre el personalizador. */
export const WP_THEME_EDITOR =
  'http://127.0.0.1:8080/wp-login.php?redirect_to=' + encodeURIComponent(WP_CUSTOMIZER)
