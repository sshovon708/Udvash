var base64PdfData = "";
        var pdfBynaryData = null;
        var maxChar = 1000;
        var antyForgery = "";
        function gettoken() {
                var token = '<input name="__RequestVerificationToken" type="hidden" value="CfDJ8N35IQ6GAvpBvtp9ntZwaHUqRCcELP2z0AgBcvaDfQxwQ9EA51gw-JFquSZapBQfB8BiFhtr217wDDfE8fldhsSCqYz05BCC321DTLQs1HNrC98MKhmj5tYlqxE7mu3g2Tj-VnwyZZl5MHR8n2tkR-aHOKlxl-u9u08YV-XgcImORStcvUO7-goBxrKLJNDvMQ" />';
                token = $(token).val();
                return token;
        }

        MathJax = {
            svg: {
                mtextInheritFont: true,
                scale: 0.5
            }
        };
