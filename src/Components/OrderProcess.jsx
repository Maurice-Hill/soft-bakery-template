import { owner } from "../Data/site"
import toast from 'react-hot-toast';
import { useState } from "react";
function OrderProcess() {
const [dateValue, setDateValue] = useState("");
 function previewMode(e) {

        e.preventDefault();
        toast.custom((t) => (
    <div className={`flex items-center gap-sm boxShadow: "4px 4px 0px #3e130f" px-4 py-3 rounded-xl shadow-[2px_2px_0px_#3e130f] bg-cardsurface border-2 border-neutral ${t.visible ? 'animate-enter' : 'animate-leave'}`}>
      <p className="text-body font-body font-semibold text-neutral">
        Preview mode — live orders go straight to your inbox once launched
      </p>
      <button onClick={() => toast.dismiss(t.id)} className=" text-neutral hover:text-accent">✕</button>
    </div>
  ), { duration: 5000 });    }

    return (
        <section id="order" className="bg-secondary/80 py-12">
  <div className="max-w-[75rem] mx-auto">

        {/* Section Header aligned to the main 75rem rail */}
      <div className="mb-xl px-6 ">
                <h2 className="text-h3 heading leading-none italic tracking-wide  mb-md">
            Place a Custom Order
          </h2>
          <hr className="border-neutral border-2 rounded-sm" />
        </div>


      <div className="grid gap-md px-6 grid-cols-1 lg:grid-cols-12 items-start  " >

          <div id="contact" className="lg:col-span-5
 bg-cardsurface border-2 border-neutral rounded-xl shadow-[6px_6px_0px_#3e130f]
p-lg md:p-xl">
              <div className="flex flex-col gap-sm  mb-sm">
                  <h3 className="heading text-h4"> Contact  </h3>
                  <address className="flex flex-col gap-xs text-body font-semibold text-neutral p-sm not-italic">
                      <a  href={owner.phoneLink} className="text-accent border-b border-neutral/20 pb-xs"> {owner.phoneNumber} </a>
                      <a href={owner.emailLink} className="text-accent border-b border-neutral/20 pb-xs"> {owner.email} </a>
    <a
        href={owner.location}
                  target="_blank"
                  rel="noreferrer"
                  className="text-neutral hover:text-accent transition-colors pt-xs"
                >
                  📍 Local Pickup · View Area on Google Maps →
                </a>
                  </address>
              </div>

              <div className="flex items-center justify-between mb-sm ">
     <h3 className="heading text-h4">
      Bakery Hours
    </h3>
                    </div>

 <dl className="flex flex-col gap-xs font-body text-body text-neutral p-sm">
    <div className="flex justify-between border-b border-neutral/20 pb-xs">
      <dt className="font-semibold">Monday</dt>
      <dd className="text-neutral/70 font-semibold">Closed</dd>
    </div>

    <div className="flex justify-between border-b border-neutral/20 pb-xs">
      <dt className="font-semibold">Tuesday</dt>
      <dd className="text-neutral/70 font-semibold">Closed</dd>
    </div>

    <div className="flex justify-between border-b border-neutral/20 pb-xs">
      <dt className="font-semibold">Wednesday</dt>
      <dd>
        <time dateTime="10:00">10:00 AM</time> – <time dateTime="17:00">5:00 PM</time>
      </dd>
    </div>

    <div className="flex justify-between border-b border-neutral/20 pb-xs">
      <dt className="font-semibold">Thursday</dt>
      <dd>
        <time dateTime="10:00">10:00 AM</time> – <time dateTime="17:00">5:00 PM</time>
      </dd>
    </div>

    <div className="flex justify-between border-b border-neutral/20 pb-xs">
      <dt className="font-semibold">Friday</dt>
      <dd>
        <time dateTime="09:00">9:00 AM</time> – <time dateTime="18:00">6:00 PM</time>
      </dd>
    </div>

    <div className="flex justify-between border-b border-neutral/20 pb-xs">
      <dt className="font-semibold">Saturday</dt>
      <dd>
        <time dateTime="09:00">9:00 AM</time> – <time dateTime="18:00">6:00 PM</time>
      </dd>
    </div>

    <div className="flex justify-between">
      <dt className="font-semibold">Sunday</dt>
      <dd>
        <time dateTime="10:00">10:00 AM</time> – <time dateTime="15:00">3:00 PM</time>
      </dd>
    </div>
  </dl>



      </div>


      <form onSubmit={previewMode} className="lg:col-span-7  w-full  bg-cardsurface border-2 border-neutral rounded-xl mx-auto flex flex-col
  p-lg md:p-xl shadow-[6px_6px_0px_#3e130f]">

               <fieldset >

                <legend className="text-h4 text-neutral font-headline font-bold "> Contact Information </legend>

                    <div className="flex flex-col gap-md">
                        <input className="form-input"  type="text" placeholder="First & Last Name " />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                            <input className="form-input" type="email" placeholder="example@gmail.com"/>
                            <input className="form-input" autoComplete="tel" type="tel" placeholder="Phone Number"/>
                        </div>

                    </div>

               </fieldset>

               <fieldset className="mt-lg">
                    <legend className="text-h4 text-neutral font-headline font-bold"> Order Details </legend>


                    <div className="flex flex-col gap-md">

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">

<div className="relative">
  <label htmlFor="event-date" className="sr-only">
    Pickup or Event Date
  </label>
  <input
    id="event-date"
    name="eventDate"
    type="date"
    value={dateValue}
    onChange={(e) => setDateValue(e.target.value)}
    className={`form-input w-full accent-accent appearance-none min-h-[3.25rem] ${
      dateValue ? "text-neutral" : "text-transparent"
    }`}
  />
  {!dateValue && (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute left-md top-1/2 -translate-y-1/2 font-body text-body font-semibold text-neutral/50"
    >
      Pickup / Event Date
    </span>
  )}
</div>

 <select className="form-input accent-accent" defaultValue="">
                            <option value=""  disabled> Select An Order Type </option>
                            <option> Cake </option>
                            <option> Pound Cake </option>
                            <option> Cobbler/Pudding </option>
                            <option> Pies </option>
                        </select>

                        </div>
                            <textarea className="form-input" placeholder="Describe your theme, flavors, guest count, or special requests..."/>

                    </div>
                   </fieldset>

               <fieldset className="mt-lg">
                   <legend className="text-h4 text-neutral font-headline font-bold"> Delivery Options </legend>


                   <div className="flex flex-col gap-md">

                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                            <label className="form-input cursor-pointer flex items-center gap-sm">
                                <input className="
        appearance-none w-4 h-4   rounded-md transition-all
        border-neutral border-3
        checked:bg-accent"  type="radio" name="delivery" value="pickup" defaultChecked /> Pickup
                            </label>
                        <label className="form-input cursor-pointer flex items-center gap-sm">
                        <input className="appearance-none w-4 h-4   rounded-md transition-all
        border-neutral border-3
        checked:bg-accent" type="radio" name="delivery" value="delivery"/> Delivery
                            </label>
                        </div>
                       <input className="form-input" autoComplete="street-address" placeholder="Delivery Address -- If Applicable"/>
                   </div>

                   </fieldset>

          {/* Hidden from humans visible to bots */}
  <div className="absolute left-[-9999px]" aria-hidden="true">
    <label htmlFor="website">Website</label>
    <input type="text" name="website" id="website"
           tabIndex="-1" autoComplete="off" />
  </div>

                <button className="mt-md mx-auto cta-button-dark bg-accent
shadow-[4px_4px_0px_#3e130f] hover:shadow-[6px_6px_0px_#3e130f] active:shadow-none transition-all
w-full" value="Send Custom Order Request" type="submit" >Send Custom Order Request </button>
                        </form>
          </div>
      </div>
        </section>
    )
}

export default OrderProcess
