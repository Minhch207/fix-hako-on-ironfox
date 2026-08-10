// ==UserScript==
// @name         Hako - Hide Push Subscription Error
// @namespace    local
// @version      1.0
// @description  Suppress the broken push subscription popup on docln.sbs
// @match        https://docln.sbs/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function () {
    'use strict';

    const originalAlert = window.alert;

    window.alert = function (message) {
        if (
            message ===
            'Failed to update the subscription. Please try again later.'
        ) {
            console.log('[Hako] Suppressed broken push subscription alert');
            return;
        }

        return originalAlert.apply(this, arguments);
    };
})();
