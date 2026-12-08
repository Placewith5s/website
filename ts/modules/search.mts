// @ts-ignore
import { Index } from "https://cdn.jsdelivr.net/npm/flexsearch@latest/dist/flexsearch.bundle.module.min.mjs";

const index = new Index(
    {tokenize: "forward"}
);

const search_targets = document.body
.querySelectorAll("section");
const inp_elem: HTMLInputElement | null = document.body
.querySelector("input#search-bar");
let not_found_holder: HTMLDivElement | null = document.body
.querySelector("search div#not-found-msg");

if (!not_found_holder)
{
    throw new Error(
        "[search]: Not found message missing!"
    );
};


const init = () => {
    for (let i = 0; i < search_targets.length; i++)
    {
        index.add(
            i,
            search_targets[i].textContent
        );
    };
};

init();


const handle_no_match = (result: number[]) =>
{
    if (result.length === 0)
    {
        console.info(
            "[search]: Search not matching. Showing not found message..."
        );
        not_found_holder.style.display = "block";
    }
    else
    {
        not_found_holder.style.display = "none";
    };
};


const handle_matches = (result: number[]) =>
{
    handle_no_match(result);

    for (let i = 0; i < search_targets.length; i++)
    {
        search_targets[i]
        .style.display = result.includes(i) ? "" : "none";
    };
};


inp_elem!.addEventListener("input", () =>
{
    const q: string = inp_elem!.value.trim();

    if (!q)
    {
        console.info(
            "[search]: Search value empty! Skipping..."
        );
        return;
    };

    const result: number[] = index.search(q);
    handle_matches(result);
});