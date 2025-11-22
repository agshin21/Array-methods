function validateUsername(username) {
  if (username.length < 5 || username.length > 15) {
    return "Error: Username must be between 5 and 15 characters.";
  }
  return "Username is valid.";
}


console.log(validateUsername("bob"));
console.log(validateUsername("john_doe")); 

function getProductCategory(productCode) {
  return productCode.charAt(0);
}


console.log(getProductCategory("A45BX")); 
console.log(getProductCategory("B123Z"));

function formatFullName(firstName, lastName) {
  return lastName.concat(", ", firstName);
}

console.log(formatFullName("John", "Doe")); 


function getLastCharacter(path) {
  return path[path.length - 1];
}


console.log(getLastCharacter("/home/user/")); 
console.log(getLastCharacter("/home/user")); 


function extractDomain(email) {
  const atIndex = email.indexOf("@");
  return email.slice(atIndex + 1);
}

console.log(extractDomain("user@example.com")); 
console.log(extractDomain("admin@company.org")); 

function extractErrorMessage(log) {
  const startIndex = log.indexOf("ERROR: ") + 7;
  return log.substring(startIndex);
}


console.log(extractErrorMessage("ERROR: Disk not found")); 

function getLastFourDigits(cardNumber) {
  return cardNumber.substr(-4);
}


console.log(getLastFourDigits("1234567890123456")); 

function formatCountryCode(code) {
  return code.toUpperCase();
}


console.log(formatCountryCode("us")); 
console.log(formatCountryCode("ca")); 

function normalizeText(text) {
  return text.toLowerCase();
}

console.log(normalizeText("JoHn@EmAiL.com")); 


function cleanInput(input) {
  return input.trim();
}


console.log(cleanInput("  hello world  "));


function removeLeadingSpaces(text) {
  return text.trimStart();
}

console.log(removeLeadingSpaces("   Hello")); 
console.log(removeLeadingSpaces("   World   ")); 

function removeTrailingSpaces(text) {
  return text.trimEnd();
}


console.log(removeTrailingSpaces("Hello.   ")); 
console.log(removeTrailingSpaces("   World!   ")); 


function formatInvoiceNumber(number) {
  return number.padStart(8, "0");
}

console.log(formatInvoiceNumber("57")); 
console.log(formatInvoiceNumber("1234"));

function formatColumnName(name) {
  return name.padEnd(20, " ");
}

console.log(formatColumnName("John") + "|"); 
console.log(formatColumnName("Alexander") + "|"); 

function generateSeparator() {
  return "-".repeat(50);
}

console.log(generateSeparator()); 

function createSlug(title) {
  return title.replace(/ /g, "-");
}


console.log(createSlug("My Page Title")); 
console.log(createSlug("Hello World Example")); 

function parseCSVNumbers(csv) {
  return csv.split(",").map(num => parseInt(num));
}

console.log(parseCSVNumbers("12,5,8,130"));

function isCriticalLog(log) {
  if (log.includes("ERROR")) {
    return "Critical: " + log;
  }
  return log;
}

console.log(isCriticalLog("ERROR: Connection failed"));
console.log(isCriticalLog("INFO: System running")); 

function isSecureURL(url) {
  return url.startsWith("https://");
}

console.log(isSecureURL("https://example.com"));
console.log(isSecureURL("http://example.com")); 

function isValidImageFile(filename) {
  return filename.endsWith(".jpg") || filename.endsWith(".png");
}

console.log(isValidImageFile("photo.jpg"));
console.log(isValidImageFile("document.pdf"));
console.log(isValidImageFile("image.png")); 