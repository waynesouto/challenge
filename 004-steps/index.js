// --- Directions
// Write a function that accepts a positive number N.
// The function should console log a step shape
// with N levels using the # character.  Make sure the
// step has spaces on the right hand side!
// --- Examples
//   steps(2)
//       '# '
//       '##'
//   steps(3)
//       '#  '
//       '## '
//       '###'
//   steps(4)
//       '#   '
//       '##  '
//       '### '
//       '####'

module.exports = (value) => {
  if (value <= 0) {
    return;
  }

  for (let i = 0; i < value; i++) {
    if (i === 0) {
      console.log('#'.padEnd(value, ' '))
    } else {
      console.log('#'.padEnd(i + 1, '#').padEnd(value, ' '))
    }
  }
}