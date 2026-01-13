const boxen = require("boxen");

const message = "I am using my first external module!";
const title = "Hurray!!!";

// Classic (default style)
console.log(
  boxen(message, {
    title: title,
    padding: 1,
    margin: 1
  })
);

// SingleDouble (mixed borders)
console.log(
  boxen(message, {
    title: title,
    padding: 1,
    margin: 1,
    borderStyle: {
      topLeft: "╔",
      topRight: "╗",
      bottomLeft: "╚",
      bottomRight: "╝",
      horizontal: "═",
      vertical: "║"
    }
  })
);

// Round (rounded corners)
console.log(
  boxen("unicorns love rainbows", {
    title: title,
    padding: 1,
    margin: 1,
    borderStyle: "round"
  })
);
