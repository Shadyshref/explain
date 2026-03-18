/// javascript closures

function createCounter() {
  let count = 0;
  return () => {
    count += 2;
    return count;
  };
}

const counter = createCounter();
console.log(counter());
console.log(counter());
console.log(counter());
console.log(counter());

// ###############

function payOnce() {
  let isPaid = false;

  return (amount) => {
    if (isPaid) {
      console.log("  لا يمكنك الدفع لان تم الدفع مسبقا");
      return
    }

    isPaid = true;
    console.log(`تم الدفع بقيمة ${amount}`);
  };
}

const proccesPayment = payOnce();
proccesPayment(100);
proccesPayment(100);
proccesPayment(100);



const [data,setDta]=usesatate(0)