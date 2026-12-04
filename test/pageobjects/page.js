const { browser } = require('@wdio/globals')

/**
* main page object containing all methods, selectors and functionality
* that is shared across all page objects
*/
module.exports = class Page {
    /**
    * Opens a sub page of the page
    * @param pageRoute route of the sub page relative to baseUrl (e.g. /cart.html)
    */
    open (pageRoute) {
        return browser.url(pageRoute)
    }
}
