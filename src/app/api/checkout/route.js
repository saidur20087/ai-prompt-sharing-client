// import { NextResponse } from "next/server";
// import Stripe from "stripe";

// // আপনার .env থেকে সিক্রেট কি দিয়ে স্ট্রাইপ ইনিশিয়ালাইজ করুন
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// export async function POST(req) {
//   try {
//     // ইউজার যদি ফ্রন্টএন্ড থেকে কোনো ডেটা (যেমন: প্রাইস বা প্রোডাক্ট আইডি) পাঠায়
//     // const { priceId } = await req.json(); 

//     const session = await stripe.checkout.sessions.create({
//       payment_method_types: ["card"],
//       line_items: [
//         {
//           // টেস্ট করার জন্য একটি ডামি প্রোডাক্টের ডিটেইলস
//           price_data: {
//             currency: "usd",
//             product_data: {
//               name: "IdeaVault Pro Plan",
//               description: "Validate and share unlimited startup ideas",
//             },
//             unit_amount: 1999, // ১৯.৯৯ ডলার (স্ট্রাইপে অ্যামাউন্ট সেন্টে হিসাব করতে হয়, তাই ১৯৯৯)
//           },
//           quantity: 1,
//         },
//       ],
//       mode: "payment", // সাবস্ক্রিপশন হলে 'subscription' হবে
//       success_url: `${process.env.NEXT_PUBLIC_BETTER_AUTH_URL}/success`, // পেমেন্ট সফল হলে যেখানে যাবে
//       cancel_url: `${process.env.NEXT_PUBLIC_BETTER_AUTH_URL}/cancel`,   // ক্যানসেল করলে যেখানে যাবে
//     });

//     return NextResponse.json({ url: session.url });
//   } catch (error) {
//     return NextResponse.json({ error: error.message }, { status: 500 });
//   }
// }