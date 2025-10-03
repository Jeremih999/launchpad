import React  from 'react'
import { useState } from 'react'
import Img from '../image.png';



const Create = () => {
  const [tokenAmount, setTokenAmount] = useState(null);
  const [supplyAmount, setSupplyAmount] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);



    function changeSupplyAmount(e) {

    // Remove anything that's not a number or comma
    const raw = e.target.value.replace(/\D/g, ''); 
    setSupplyAmount(raw);
    // setTokenAmount(e.target.value); // allow free typing
    }

    function formatSupplyAmount() {
    const num = supplyAmount.replace(/,/g, '');
    if (isNaN(num)) return;

    const formatted = num.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    setSupplyAmount(formatted);
    }



    function changeAmount(e) {

    // Remove anything that's not a number or comma
    const raw = e.target.value.replace(/\D/g, ''); 
    setTokenAmount(raw);
    // setTokenAmount(e.target.value); // allow free typing
    }

    function formatAmount() {
    const num = tokenAmount.replace(/,/g, '');
    if (isNaN(num)) return;

    const formatted = num.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    setTokenAmount(formatted);
    }


  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(imageUrl);
    }
  };
   
  return (
    <div className='container'>
        
          <div className='formContainer'>
            <h1 className='header'>Create Your Token </h1>
            <form action="" className='form'>
                <div className='inputGroup'>
                    <div className='formControl'>
                        <label>Token Name</label>
                        <input type="text" placeholder='Token Name' className='inputBox'/>
                    </div>
                    <div className='formControl'>
                        <label>Token Symbol</label>
                        <input type="text" placeholder='Token Symbol' className='inputBox'/>
                    </div>
                    <div className='formControl'>
                        <label>Total Supply</label>
                        <input type="text" placeholder='Total Supply' value={supplyAmount} onChange={changeSupplyAmount} onBlur={formatSupplyAmount}  className='inputBox'/>
                    </div>
                    <div className='formControl'>
                        <label>Initial MarketCap(IRYS) </label>
                        <input type="text" placeholder='Initial MarketCap' value={tokenAmount} onChange={changeAmount} onBlur={formatAmount}   className='inputBox'/>
                    </div>
                </div>
                     <div className='formControl imgField'>
                        {/* <label htmlFor="tokenImage">Token Image</label> */}
                        <label htmlFor="tokenImage" className="customFileDiv">
                            <div className='inputImg'>
                                
                                {selectedImage ? (
                                    <img 
                                    src={selectedImage} 
                                    alt="Selected" 
                                    style={{ width: '150px', height: '150px', objectFit: 'cover' }}
                                    />
                                ) : (
                                    <>
                                    <img src={Img} alt="image" width={40} height={40} />
                                    <span>Click to upload image</span>
                                    </>
                                )}
                            </div>
                        </label>
                        <input
                            type="file"
                            id="tokenImage"
                            className="inputBox"
                            accept="image/*"
                            onChange={handleImageChange}
                            style={{ display: 'none' }}
                        />
                    </div>
                     <textarea name="" id="" cols="30" rows="10" placeholder='Token Description' className='textArea'></textarea>
                    <input type="submit" value="Create Token" className='createBtn'/>
            </form>
         </div>
    </div>
  )
}

export default Create

