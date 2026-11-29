/** Site-wide settings. */

/** Buttondown newsletter username (buttondown.com/<username>): the early access list. */
export const BUTTONDOWN_USERNAME = 'REPLACE_WITH_BUTTONDOWN_USERNAME';
export const BUTTONDOWN_ACTION = `https://buttondown.com/api/emails/embed-subscribe/${BUTTONDOWN_USERNAME}`;

/**
 * Web3Forms access key for the contact form. It is public by design: it only lets this form send mail to the
 * inbox it was created for, and that address never appears on the page.
 */
export const WEB3FORMS_ACCESS_KEY = 'REPLACE_WITH_WEB3FORMS_ACCESS_KEY';
