PI = window.PI || {
    D: document,
    W: window,
};

/*
* Common init global to entire website:
* */
PI.Utils = {
    init: function () {
        PI.Utils.stickyNavigation();
         PI.Utils.accordion();
        // alert('hello');
    },
    // main user menu
    ctxMenu: function () {
        let e = $('._menu ');
        if (e.length) {
            e.on('click', function () {
                e.toggleClass('act');
            });
        }

        // stop event propogation
        PI.Utils.stopPropogation(e.find('ul'));
        // Click outside
        PI.Utils.clickOutside(e, function () {
            $('._menu ').removeClass('act');
        });

    },

     // sticky navigation
    stickyNavigation: function () {

        const header = PI.D.querySelector('.header');
        const nav = PI.D.querySelector('.navigation');
        const content = PI.D.querySelector('.content');
        const aside = PI.D.querySelector('.rightPanel');

    if (!header || !nav) return;

    // const headerBottom = header.offsetTop + header.offsetHeight;
    const navOffsetTop = nav.offsetTop;
    const asideOffsetTop = nav.offsetTop;

    function toggleNav() {

        if (PI.W.scrollY + header.offsetHeight >= asideOffsetTop + 205) {
            aside.classList.add('fixed');
        } else {
            aside.classList.remove('fixed');
        }
        

        if (PI.W.scrollY + header.offsetHeight >= navOffsetTop + 70) {
            content.classList.add('fixed');
            
        } else {
            content.classList.remove('fixed');
        }

    }

    PI.W.addEventListener('scroll', toggleNav);
    PI.W.addEventListener('resize', toggleNav);

    toggleNav();
    },

    // Accordion
    accordion: function () {
    const accordions = document.querySelectorAll('.accord li');

    if (!accordions.length) return;

    accordions.forEach(li => {
        const btn = li.querySelector('button');

        if (!btn) return;

        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();

            const isActive = li.classList.contains('active');

            // Close all (single open behavior)
            accordions.forEach(item => item.classList.remove('active'));

            // Toggle current
            if (!isActive) {
                li.classList.add('active');
            }
        });
    });
},


};

/*
* PI Generic Ajax object:
* Methods to submit data.
* */
PI.HTTP = {
    /**
     * Make an HTTP request.
     * @param {string} method - HTTP method (GET, POST, PUT, DELETE).
     * @param {string} url - The URL to request.
     * @param {object} data - The data to send in the request body.
     * @param {object} headers - The headers that can be sent in request
     * @param {function} callback - Callback function for handling the response.
     */
    request: async function (method, url, data, headers, callback) {
        const token = this.getExpiry();
        if (token) {
            await this.validateExpiry();
        }

        $.ajax({
            url: url,
            type: method,
            data: JSON.stringify(data),
            // data: data,
            headers: headers,
            xhrFields: {
                withCredentials: true
            },
            contentType: method === 'GET' ? 'application/x-www-form-urlencoded; charset=UTF-8' : 'application/json',

            success: function (response) {
                callback(null, response);
            },
            error: function (xhr, _) {
                callback(xhr, null);
            }
        });
    },

    // Helper methods for common HTTP methods

    get: function (url, data, callback) {
        if (typeof (data) === 'function') {
            callback = data;
            data = {};
        }
        return this.request('GET', url, data, {}, callback);
    },

    post: function (url, data, callback) {
        if (typeof (data) === 'function') {
            callback = data;
            data = {};
        }
        return this.request('POST', url, data, {}, callback);
    },

};

/*
* Entry point
* */
document.addEventListener('DOMContentLoaded', function () {
    PI.Utils.init();
});