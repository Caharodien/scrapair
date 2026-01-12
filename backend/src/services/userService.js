// In-memory user database
let businessUsers = [];
let recyclerUsers = [];
let userId = 1;

/**
 * Check if business email exists
 */
const businessEmailExists = (email) => {
  return businessUsers.some(user => user.email === email);
};

/**
 * Check if recycler email exists
 */
const recyclerEmailExists = (email) => {
  return recyclerUsers.some(user => user.email === email);
};

/**
 * Register new business user
 */
const registerBusiness = (businessData) => {
  if (businessEmailExists(businessData.email)) {
    return { error: 'Email already registered' };
  }

  const newBusiness = {
    id: userId++,
    type: 'business',
    businessName: businessData.businessName,
    email: businessData.email,
    password: businessData.password, // In production, hash this!
    phone: businessData.phone,
    createdAt: new Date().toISOString()
  };

  businessUsers.push(newBusiness);
  return newBusiness;
};

/**
 * Register new recycler user
 */
const registerRecycler = (recyclerData) => {
  if (recyclerEmailExists(recyclerData.email)) {
    return { error: 'Email already registered' };
  }

  const newRecycler = {
    id: userId++,
    type: 'recycler',
    companyName: recyclerData.companyName,
    email: recyclerData.email,
    password: recyclerData.password, // In production, hash this!
    phone: recyclerData.phone,
    specialization: recyclerData.specialization || '',
    createdAt: new Date().toISOString()
  };

  recyclerUsers.push(newRecycler);
  return newRecycler;
};

/**
 * Find business user by email
 */
const findBusinessByEmail = (email) => {
  return businessUsers.find(user => user.email === email) || null;
};

/**
 * Find recycler user by email
 */
const findRecyclerByEmail = (email) => {
  return recyclerUsers.find(user => user.email === email) || null;
};

/**
 * Verify business credentials
 */
const verifyBusinessCredentials = (email, password) => {
  const business = findBusinessByEmail(email);
  if (!business) return null;
  if (business.password !== password) return null; // In production, use bcrypt
  return business;
};

/**
 * Verify recycler credentials
 */
const verifyRecyclerCredentials = (email, password) => {
  const recycler = findRecyclerByEmail(email);
  if (!recycler) return null;
  if (recycler.password !== password) return null; // In production, use bcrypt
  return recycler;
};

module.exports = {
  registerBusiness,
  registerRecycler,
  findBusinessByEmail,
  findRecyclerByEmail,
  verifyBusinessCredentials,
  verifyRecyclerCredentials,
  businessEmailExists,
  recyclerEmailExists
};
