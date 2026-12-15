const cipherForm = document.querySelector('.cipher-form');
const plainText = document.querySelector('#plain-text');
const cipherIndex = document.querySelector('#cipher-index');
const encryptedText = document.querySelector('#encrypted-text');

cipherIndex.addEventListener('input', () => {
  cipherIndex.setCustomValidity('');
});

cipherForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const shift = Number(cipherIndex.value);
  if (!Number.isSafeInteger(shift)) {
    cipherIndex.setCustomValidity('Enter a whole number for the cipher index.');
    cipherIndex.reportValidity();
    return;
  }

  cipherIndex.setCustomValidity('');

  try {
    encryptedText.value = Array.from(plainText.value, (character) => {
      const shiftedCodePoint = character.codePointAt(0) + shift;
      if (shiftedCodePoint < 0 || shiftedCodePoint > 0x10ffff) {
        throw new RangeError('The shifted character is outside the Unicode range.');
      }
      return String.fromCodePoint(shiftedCodePoint);
    }).join('');
  } catch (error) {
    if (!(error instanceof RangeError)) {
      throw error;
    }

    encryptedText.value = '';
    cipherIndex.setCustomValidity('This shift produces a character outside the Unicode range.');
    cipherIndex.reportValidity();
  }
});
