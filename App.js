// const heading=React.createElement(
//     "h1",
//     {
//         id:"heading",xyz:"abc"
//     },
//     "hello world from react"
// );
// console.log(heading);
// const root=ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);

// How to create multiple elements.
const parent=React.createElement(
    "div",
    {
        id:"parent"
    },
    [
    React.createElement(
       "div",
       {
        id:"child"
       },
       [
    React.createElement("h1",{},"Hello"),  

    ]),
    React.createElement(
       "div",
       {
        id:"child"
       },
       [
    React.createElement("h1",{},"Hello"),
    React.createElement("h2",{},"Hello"),
    React.createElement("h3",{},"hellosuv"), 

    ])
]
);
const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);