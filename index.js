/* 
1. Use the inquirer npm package to get user input.
2. Use the qr-image npm package to turn the user entered URL into a QR code image.
3. Create a txt file to save the user input using the native fs node module.
*/

// import inquirer from 'inquirer';
// import qr from 'qr-image';
// import fs from 'fs';

// inquirer
//   .prompt([
//     {
//       type: 'input',
//       name: 'username',
//       message: 'What is your username?'
//     },
//     {
//         type: 'input',
//         name: 'age',
//         message: 'How old are you?'
//     },
//     {
//         type: 'select',
//         name: 'language',
//         message: 'Which language are you learning?',
//         choices: [
//           'JavaScript',
//           'Python',
//           'Java',
//           'C++'
//         ]
//     },
//     {
//         type: 'confirm',
//         name: 'continue',
//         message: 'Do you want to continue?'
//     }

//   ])
//   .then((answers) => {
//     let answers_username = answers.username;
//     let answers_age = answers.age;
//     let answers_language = answers.language;
//     let answers_continue = answers.continue;

//     console.log('\n--- Your Information ---');
//     console.log(`Your username: , ${answers.username}!`);
//     console.log(`Age: ${answers_age}`);
//     console.log(`You selected: ${answers_language}`);
//     if (answers_continue) {
//         console.log('Continuing...');
//       } else {
//         console.log('Goodbye!');
//       }

//   })
//   .catch((error) => {
//     console.log(error);
//   });




// method one:
// const qr_svg = qr.image('answers.username', { type: 'png' });
// qr_svg.pipe(fs.createWriteStream('hhh.png'));


//method two:
// const svg_string = qr.imageSync(answers.url, { type: 'png' });
// fs.writeFileSync('hhhhhh.png', svg_string);


// the solution:
import inquirer from 'inquirer';
import qr from 'qr-image';
import fs from 'fs';

inquirer
  .prompt([
    {
      type: 'input',
      name: 'name',
      message: 'What would you like to name the QR Image?'
    },
    {
      type: 'input',
      name: 'url',
      message: 'What is your URL?'
    }
  ])
  .then((answers) => {
    console.log(`The QR Image Name: , ${answers.name}!`);
    console.log(`Your URL: , ${answers.url}!`);
    const qr_svg = qr.image(answers.url, { type: 'png' });
    qr_svg.pipe(fs.createWriteStream(`${answers.name}.png`));
    console.log("successfully!");
    fs.writeFile("URL.txt", answers.url, (err) => {
      if (err) throw err;
      console.log("The file has been saved!");
    });

  })
  .catch((error) => {
    console.log(error);
  });