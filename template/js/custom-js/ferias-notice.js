// Aviso de férias no topo do carrinho (/app/#/cart) e do checkout (/app/#/checkout).
// Sai sozinho depois de 28/02/2027 (data do navegador).

const NOTICE_ID = 'ferias-notice'
const END_DATE = new Date('2027-03-01T00:00:00-03:00')

const NOTICE_HTML = `
  <div id="${NOTICE_ID}" class="ferias-notice container" role="alert">
    <strong>Atenção:</strong> Avalie sua urgência antes de fechar seu pedido.
    Estamos em férias e as postagens serão feitas até a segunda quinzena de fevereiro,
    o prazo do frete só conta depois da postagem. Avalie sua urgência.
    Não temos troca e nem devolução de produtos de promoção.
  </div>
`

const isCartOrCheckout = () => {
  const path = window.location.hash.replace(/^#/, '')
  return /^\/cart(\/|$)/.test(path) || /(^|\/)checkout(\/|$)/.test(path)
}

const toggleNotice = () => {
  let $notice = document.getElementById(NOTICE_ID)
  if (!$notice) {
    const $spa = document.getElementById('spa')
    if (!$spa) return
    $spa.insertAdjacentHTML('afterbegin', NOTICE_HTML)
    $notice = document.getElementById(NOTICE_ID)
  }
  $notice.style.display = isCartOrCheckout() ? '' : 'none'
}

if (new Date() < END_DATE) {
  window.addEventListener('hashchange', toggleNotice)
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', toggleNotice)
  } else {
    toggleNotice()
  }
}
