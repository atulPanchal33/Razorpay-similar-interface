// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const href = a.getAttribute('href');
    if(href.length>1){
      e.preventDefault();
      const el = document.querySelector(href);
      if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
    }
  });
});

// Razorpay checkout
async function openCheckout(e){
  const scriptSrc='https://checkout.razorpay.com/v1/checkout.js';
  if(!window.Razorpay){
    await new Promise(res=>{
      const s=document.createElement('script');s.src=scriptSrc;s.onload=res;s.onerror=res;document.body.appendChild(s);
    });
  }
  if(window.Razorpay){
    const options={
      key:'rzp_test_0tpemkHKm5K1Bc',
      amount:199900,
      currency:'INR',
      name:'Payly Demo',
      description:'Demo payment',
      handler:function(response){
        alert('Payment success! ID: '+response.razorpay_payment_id);
      },
      prefill:{name:'Rahul',email:'rahul@company.com',contact:'9999999999'},
      theme:{color:'#0052ff'}
    };
    const rzp=new Razorpay(options);
    rzp.open();
  }
  else alert('Checkout failed. Please check your internet.');
}

// Button event binding
document.querySelectorAll('.btn-primary').forEach(btn=>{
  btn.addEventListener('click',(ev)=>{
    if(ev.target.closest('.hero-card')) openCheckout(ev);
    else{
      const p=document.getElementById('products');
      if(p) p.scrollIntoView({behavior:'smooth'});
    }
  });
});
