
const checkoutState = {
  fullName: '',
  email: '',
  phone: '',
  shippingAddress: '',
  pincode: '',
  paymentMethod: ''
};

function updateCheckoutState(fieldName,value) {
  if (fieldName in checkoutState) {
    checkoutState[fieldName] = value;
  }
}

function getCheckoutState() {
  return { ...checkoutState };
}
// checking if it stored for my sanity