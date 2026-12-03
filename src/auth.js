const loginKey = 'petalia-demo-login'
const form = document.querySelector('form')
const dashboardLink = document.querySelector('[data-signed-in]')
const signedOutLinks = document.querySelectorAll('[data-signed-out]')
const logoutLink = document.querySelector('[data-logout]')

function updateAccountLinks() {
    const signedIn = sessionStorage.getItem(loginKey) === 'true'

    dashboardLink.hidden = !signedIn
    signedOutLinks.forEach((link) => {
        link.hidden = signedIn
    })
}

if (dashboardLink) {
    updateAccountLinks()
    // Refresh the links when the browser restores Home from its history.
    window.addEventListener('pageshow', updateAccountLinks)
}

// The browser only fires submit after the form passes its HTML validation.
form?.addEventListener('submit', (event) => {
    event.preventDefault()
    sessionStorage.setItem(loginKey, 'true')
    form.reset()
    window.location.assign('./dashboard.html')
})

logoutLink?.addEventListener('click', () => {
    sessionStorage.removeItem(loginKey)
})
