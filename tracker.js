(function () {

const SUPABASE_URL = "https://lzsgoxwmvyewbwrteown.supabase.co";
const SUPABASE_KEY = "sb_publishable_9KuuvtNvzpqoYBerjUMGPw_kE4b6ZpX";

function getDevice(){

    return /mobile/i.test(navigator.userAgent)
    ? "Celular"
    : "Computador";

}

fetch(SUPABASE_URL + "/rest/v1/acessos", {

    method: "POST",

    headers: {
        "Content-Type": "application/json",
        "apikey": SUPABASE_KEY,
        "Authorization": "Bearer " + SUPABASE_KEY,
        "Prefer": "return=minimal"
    },

    body: JSON.stringify({

        pagina: window.location.pathname,

        dispositivo: getDevice(),

        origem: document.referrer || "Direto"

    })

});

})();