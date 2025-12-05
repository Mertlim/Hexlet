const containsChar = (text, bukva) => {
	return text.includes(bukva)
}

const reverse = (text) => {
	return text.split('').reverse().join('')
}

const wordsToRegister = (text) => {
	let result = ''
	for (let i = 0; i < text.length; i++) {
		if (i % 2 === 0) {
			result += text[i].toLowerCase()
		} else {
			result += text[i].toUpperCase()
		}
	}
	return result
}

const sumOfDigitsInString = (text) => {
	let sum = 0
	for (let i = 0; i < text.length; i++) {
		let char = text[i]
		if (char >= '0' && char <= '9') {
			sum += Number(char)
		}
	}
	return sum
}

const checkChars = (text, letter, letterZamena) => {
	let result = ''
	let found = false
	for (let i = 0; i < text.length; i++) {
		if (text[i] === letter) {
			result += letterZamena
			found = true
		} else {
			result += text[i]
		}
	}
	return found ? result : 'Error'
}