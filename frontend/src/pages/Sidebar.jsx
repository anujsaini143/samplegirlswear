import React, { useState } from 'react'
import { FaChevronDown, FaChevronUp, FaSearch } from 'react-icons/fa'

export default function Sidebar() {
  const [open, setOpen] = useState(true);
  const [active, setActive] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const toggles = (menu) => {
    setActive(active == menu ? null : menu)
  }

  const colors = [
    { name: 'Red ', class: 'bg-red-600' },
    { name: 'Green ', class: 'bg-green-600' },
    { name: 'Pink ', class: 'bg-pink-600' },
    { name: 'Blue ', class: 'bg-blue-600' },
    { name: 'Maroon', class: 'bg-red-900' },
    { name: 'Yellow ', class: 'bg-yellow-500' },
    { name: 'Gray ', class: 'bg-gray-500' },
    { name: 'Purple ', class: 'bg-purple-500' },
  ];
  const items = [
    { name: 'Chiffon (243)' },
    { name: 'Cotton (158)', },
    { name: 'Gajji Silk (502)' },
    { name: 'Georgette (403)', },
    { name: 'Khaddi Georgette (136)', },
    { name: 'Kota Doriya (102)' },
    { name: 'Ojariya Crepe (138)', },
    { name: 'Organza (113)', },
  ];
  const items1 = [
    { name: 'Bridal (510)' },
    { name: 'Casual (548)', },
    { name: 'Daily Wear (69)' },
    { name: 'Engagment (327)', },
    { name: 'Festive (1584)' },
    { name: 'Haldi (112)', },
    { name: 'Mangal Path (210)', },
    { name: 'Mehndi (78)', },
  ];
  const items2 = [
    { name: 'Ajrakh (42)' },
    { name: 'Banarasi (279)', },
    { name: 'Bandhani (914)' },
    { name: 'Bollywood (190)', },
    { name: 'Designer (223)' },
    { name: 'Kalamkari (18)', },
    { name: 'Leheriya (144)', },
    { name: 'Paithani (5)', },
  ];
  const items3 = [
    { name: 'Aari Tari (59)' },
    { name: 'Beads (119)', },
    { name: 'Chinkakari (1)' },
    { name: 'CutWork (121)', },
    { name: 'Embroidery (64)' },
    { name: 'Gota Patti (968)', },
    { name: 'Handwork (105)', },
    { name: 'Mirror (66)', },
  ];
  const price = [
    { name: '$ 10,499' },
    { name: '$ 2,999' },
    { name: '$ 13,199' },
  ];
  const category = [
    { name: 'Ready To Wear' },
    { name: 'Ready To Wear Saress With Pocket' },
    { name: 'Saress' },
  ];
  const items4 = [
    { name: '38 (7)' },
    { name: '40 (33)', },
    { name: '42 (33)' },
    { name: '44 (33)', },
    { name: '46 (26)' },
  ];
  const items5 = [
    { name: 'Saress (1225)' },
    { name: 'Lehenga (509)', },
    { name: 'Chunri Pila (355)' },
    { name: 'Suits (106)', },
    { name: 'Dupatta (391)' },
    { name: 'Kurtis (34)' },
    { name: 'Indo Westron (26)' },
  ];
  const items7 = [
    { name: 'Available (2376)' },
    { name: 'Out  of stock (294)', },
  ];
  const filteredColors = colors.filter(color =>
    color.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredColors11 = price.filter(pri =>
    pri.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredColors111 = category.filter(pri =>
    pri.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredColors1 = items.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredColors2 = items1.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredColors3 = items2.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredColors4 = items3.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredColors5 = items4.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredColors6 = items5.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredColors8 = items7.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  return (
    <div className='w-full p-3'>
 
      <div>
        <div onClick={() => { toggles(active === "aafirst" ? "" : "aafirst") }} className='flex my-2 items-center cursor-pointer justify-between'>
          <h1 className={`text-[20px] ${active === "aafirst" ? "font-bold" : ""}`}>Category</h1>
          <span>{active === "aafirst" ? <FaChevronDown /> : <FaChevronUp />}</span>
        </div>

        <div className={`transition-all space-y-3 overflow-hidden duration-500 px-3 ${active === "aafirst" ? "h-auto opacity-100" : "h-0 opacity-0"}`}>
          <div className='mt-2 flex items-center gap-2'>
            <span><FaSearch /></span>
            <input
              type="text"
              onChange={(e) => setSearchTerm(e.target.value)}
              value={searchTerm}
              placeholder="Search Category..."
              className='border-gray-200 outline-none border-b'
            />
          </div>

          <hr className='my-1 border border-gray-200' />

          {filteredColors111.map((color, idx) => (
            <div key={idx} className='mt-2 flex items-center gap-2'>
              <input type="checkbox" className='cursor-pointer' />
              <span className={`${color.class} rounded-full p-2`}></span>
              <span>{color.name}</span>
            </div>
          ))}
        </div>
      </div>
      <hr className='my-2 border border-gray-200' />
      <div>
        <div onClick={() => { toggles(active === "afirst" ? "" : "afirst") }} className='flex my-2 items-center cursor-pointer justify-between'>
          <h1 className={`text-[20px] ${active === "afirst" ? "font-bold" : ""}`}>Price</h1>
          <span>{active === "afirst" ? <FaChevronDown /> : <FaChevronUp />}</span>
        </div>

        <div className={`transition-all space-y-3 overflow-hidden duration-500 px-3 ${active === "afirst" ? "h-auto opacity-100" : "h-0 opacity-0"}`}>
          <div className='mt-2 flex items-center gap-2'>
            <span><FaSearch /></span>
            <input
              type="text"
              onChange={(e) => setSearchTerm(e.target.value)}
              value={searchTerm}
              placeholder="Search Price..."
              className='border-gray-200 outline-none border-b'
            />
          </div>

          <hr className='my-1 border border-gray-200' />

          {filteredColors11.map((color, idx) => (
            <div key={idx} className='mt-2 flex items-center gap-2'>
              <input type="checkbox" className='cursor-pointer' />
              <span className={`${color.class} rounded-full p-2`}></span>
              <span>{color.name}</span>
            </div>
          ))}
        </div>
      </div>
      <hr className='my-2 border border-gray-200' />
      <div>
        <div onClick={() => { toggles(active === "first" ? "" : "first") }} className='flex my-2 items-center cursor-pointer justify-between'>
          <h1 className={`text-[20px] ${active === "first" ? "font-bold" : ""}`}>Color</h1>
          <span>{active === "first" ? <FaChevronDown /> : <FaChevronUp />}</span>
        </div>

        <div className={`transition-all space-y-3 overflow-hidden duration-500 px-3 ${active === "first" ? "h-auto opacity-100" : "h-0 opacity-0"}`}>
          <div className='mt-2 flex items-center gap-2'>
            <span><FaSearch /></span>
            <input
              type="text"
              onChange={(e) => setSearchTerm(e.target.value)}
              value={searchTerm}
              placeholder="Search color..."
              className='border-gray-200 outline-none border-b'
            />
          </div>

          <hr className='my-1 border border-gray-200' />

          {filteredColors.map((color, idx) => (
            <div key={idx} className='mt-2 flex items-center gap-2'>
              <span className={`${color.class} rounded-full px-3 py-2`}></span>
              <span>{color.name}</span>
            </div>
          ))}
        </div>
      </div>
      <hr className='my-2 border border-gray-200' />
      <div>
        <div onClick={() => { toggles(active === "three" ? "" : "three") }} className='flex my-2 items-center cursor-pointer justify-between'>
          <h1 className={`text-[20px] ${active == "three" ? "font-bold" : ""}`}>Type</h1>
          <span>{active === "three" ? <FaChevronDown /> : <FaChevronUp />}</span>
        </div>

        <div className={` px-3 transition-all space-y-3 overflow-hidden duration-500 ${active === "three" ? "h-auto opacity-100" : "h-0 opacity-0"}`}>
          <div className='mt-2 flex items-center gap-2'>
            <span><FaSearch /></span>
            <input
              type="text"
              onChange={(e) => setSearchTerm(e.target.value)}
              value={searchTerm}
              placeholder="Search..."
              className='border-gray-200 outline-none border-b'
            />
          </div>

          <hr className='my-1 border border-gray-200' />

          {filteredColors2.map((item, idx) => (
            <div key={idx} className='mt-2 flex items-center gap-2'>
              <input type="checkbox" className='cursor-pointer' />
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      </div>
      <hr className='my-2 border border-gray-200' />
      <div>
        <div onClick={() => { toggles(active === "second" ? "" : "second") }} className='flex my-3 items-center cursor-pointer justify-between'>
          <h1 className={`text-[20px] ${active == "second" ? "font-bold" : ""}`}>Fabric</h1>
          <span>{active === "second" ? <FaChevronDown /> : <FaChevronUp />}</span>
        </div>

        <div className={` px-3 transition-all space-y-3 overflow-hidden duration-500 ${active === "second" ? "h-auto opacity-100" : "h-0 opacity-0"}`}>
          <div className='mt-2 flex items-center gap-2'>
            <span><FaSearch /></span>
            <input
              type="text"
              onChange={(e) => setSearchTerm(e.target.value)}
              value={searchTerm}
              placeholder="Search..."
              className='border-gray-200 outline-none border-b'
            />
          </div>

          <hr className='my-1 border border-gray-200' />

          {filteredColors1.map((item, idx) => (
            <div key={idx} className='mt-2 flex items-center gap-2'>
              <input type="checkbox" className='cursor-pointer' />
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      </div>
      <hr className='my-2 border border-gray-200' />
      <div>
        <div onClick={() => { toggles(active === "five" ? "" : "five") }} className='flex my-2 items-center cursor-pointer justify-between'>
          <h1 className={`text-[20px] ${active == "five" ? "font-bold" : ""}`}>Work</h1>
          <span>{active === "five" ? <FaChevronDown /> : <FaChevronUp />}</span>
        </div>

        <div className={` px-3 transition-all space-y-3 overflow-hidden duration-500 ${active === "five" ? "h-auto opacity-100" : "h-0 opacity-0"}`}>
          <div className='mt-2 flex items-center gap-2'>
            <span><FaSearch /></span>
            <input
              type="text"
              onChange={(e) => setSearchTerm(e.target.value)}
              value={searchTerm}
              placeholder="Search..."
              className='border-gray-200 outline-none border-b'
            />
          </div>

          <hr className='my-1 border border-gray-200' />

          {filteredColors4.map((item, idx) => (
            <div key={idx} className='mt-2 flex items-center gap-2'>
              <input type="checkbox" className='cursor-pointer' />
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      </div>
      <hr className='my-2 border border-gray-200' />
      <div>
        <div onClick={() => { toggles(active === "eight" ? "" : "eight") }} className='flex my-2 items-center cursor-pointer justify-between'>
          <h1 className={`text-[20px] ${active == "eight" ? "font-bold" : ""}`}>Availability</h1>
          <span>{active === "eight" ? <FaChevronDown /> : <FaChevronUp />}</span>
        </div>

        <div className={` px-3 transition-all space-y-3 overflow-hidden duration-500 ${active === "eight" ? "h-auto opacity-100" : "h-0 opacity-0"}`}>
          <div className='mt-2 flex items-center gap-2'>
            <span><FaSearch /></span>
            <input
              type="text"
              onChange={(e) => setSearchTerm(e.target.value)}
              value={searchTerm}
              placeholder="Search..."
              className='border-gray-200 outline-none border-b'
            />
          </div>

          <hr className='my-1 border border-gray-200' />

          {filteredColors8.map((item, idx) => (
            <div key={idx} className='mt-2 flex items-center gap-2'>
              <input type="checkbox" className='cursor-pointer' />
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
