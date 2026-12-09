// @ts-ignore
import {createApp, ref} from "https://cdn.jsdelivr.net/npm/vue@latest/dist/vue.runtime.esm-browser.prod.js"


createApp({
    setup() {
        const year = ref("");


        const upd_year = (): void => {
            const current_date: Date = new Date();
            const current_year: number =
                current_date.getFullYear();

            year.value =
            current_year.toString() + "\u2009";
        };

        upd_year();

        return {
            year,
            upd_year
        };
    },

    render() {
        return this.year;
    }
}).mount("#year");