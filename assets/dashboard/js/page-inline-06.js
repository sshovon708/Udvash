var antyForgery = "";
        function gettoken() {
            var token = '<input name="__RequestVerificationToken" type="hidden" value="CfDJ8N35IQ6GAvpBvtp9ntZwaHU5piaiNDSFnsCgd6PVbzCtrGo2sZXUqVIw7NoMZkr1Rad24IooQah0VnNDzqsONpnvOWphdMPfUl3tB9o0YVOOSDWAtY83Njeme1uGcziIhDQ24dNjUo6k906lI8uoVa3u1MKCjxrcAw2A8tjVqMBbPl5YoBpPgUCHM_LcNoAPVg" />';
            token = $(token).val();
            return token;
        }
