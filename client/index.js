// import { react } from 'react';

$(document).ready(() => {
    // Scrape button handler
    $('#scrapeBtn').on('click', function() {
        let url = $('#targetUrl').val().trim();
        // Basic sanitization
        if (!/^https?:\/\//i.test(url)) {
            $('#scrapedContent').html('<span style="color:red;">Invalid URL. Must start with http:// or https://</span>');
            return;
        }
        $('#scrapedContent').html('Scraping...');
        $.ajax({
            url: '/scrape',
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({ url }),
            success: function(response) {
                $('#scrapedContent').text('');
                // Display the raw HTML as text for safety
                $('<pre/>').text(response.html).appendTo('#scrapedContent');
            },
            error: function(xhr) {
                let msg = 'Failed to scrape the page.';
                if (xhr.responseJSON && xhr.responseJSON.error) {
                    msg += ' Server error: ' + xhr.responseJSON.error;
                } else if (xhr.status) {
                    msg += ' (HTTP ' + xhr.status + ')';
                    console.log(msg);
                }
                $('#scrapedContent').html('<span style="color:red;">' + msg + '</span>');
            }
        });
    });
});



