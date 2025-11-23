// tunggu sampai DOM siap agar querySelector tidak null
document.addEventListener('DOMContentLoaded', function () {
  // debug awal: lihat apakah file js ter-load
  console.log('main.js loaded');

  var myImage = document.querySelector('#logo');
  var myButton = document.querySelector('#changeUserBtn');
  var myHeading = document.querySelector('h1');


  if (myImage) {
    myImage.addEventListener('click', function () {
      var mySrc = myImage.getAttribute('src');
      console.log('current src:', mySrc);
      if (mySrc === 'images/firefox.png') {
        myImage.setAttribute('src', 'images/firefox2.png');
      } else {
        myImage.setAttribute('src', 'images/firefox.png');
      }
    });
  }

  function setUserName() {
    var myName = prompt('Please enter your name:');
    if (!myName) {
      alert('Name not set. Try again if you want to store a name.');
      return;
    }
    localStorage.setItem('name', myName);
    if (myHeading) myHeading.textContent = 'Mozilla is cool, ' + myName;
  }

  var storedName = localStorage.getItem('name');
  if (storedName && myHeading) {
    myHeading.textContent = 'Mozilla is cool, ' + storedName;
  } else {
    if (myHeading) myHeading.textContent = 'Mozilla is cool';
  }

  if (myButton) {
    myButton.addEventListener('click', function () {
      setUserName();
    });
  }
});
