import React from 'react'
import './News.css'
import New_img from '../../assets/news_img.png'
function News() {
  return (
    <div >
      <div className="news-container">
        <p className='latest-updates'>Latest Update</p>
        <h2 className='h2'>Exiting School Events</h2>
        <p className='para'>
            Discover the latest happenings, from gacuba milestones to extracurricular 
                    achievements, shaping our vibrant community.</p> <br />
                    <p className='para1'>Welcome To Gs gacuba 2AS , ypou gateeway to bundles learning opportinuties.</p>
      </div>
      <div className="card">
      <img src={New_img} alt="" className='img' />
      <p className='new-date'> Tuesday, 02 September, 2025</p>
      <h3 className='news-text'>
        GS GACUBA was best in the wiining the interscolairein the rubavu <br />
                    district and was the best in gisenyi</h3><br /><br />
        <p className='para-new'>
            GS Gacuba 2A has enterd in the championms of he disrtrict and the country <br />
            To winthe champioma of CAF federation cup and the FIFA because  is <br />
            Th best in the rubavu ditrict with their leaders and the good teachrs
        </p>
        </div>
        <button className='btn-1'>Read More</button>
        <div className="card1">
        <img src={New_img} alt="" className='img' />
      <p className='new-date'> Tuesday, 02 September, 2025</p>
      <h3 className='news-text'>
        GS GACUBA was best in the wiining the interscolairein the rubavu <br />
                    district and was the best in gisenyi</h3><br /><br />
        <p className='para-new'>
            GS Gacuba 2A has enterd in the championms of he disrtrict and the country <br />
            To winthe champioma of CAF federation cup and the FIFA because  is <br />
            Th best in the rubavu ditrict with their leaders and the good teachrs
        </p>
        </div>
        <button className='btn-2'>Read More</button>
        <div className="card2">
        <img src={New_img} alt="" className='img' />
      <p className='new-date'> Tuesday, 02 September, 2025</p>
      <h3 className='news-text'>
        GS GACUBA was best in the wiining the interscolairein the rubavu <br />
                    district and was the best in gisenyi</h3><br /><br />
        <p className='para-new'>
            GS Gacuba 2A has enterd in the championms of he disrtrict and the country <br />
            To winthe champioma of CAF federation cup and the FIFA because  is <br />
            Th best in the rubavu ditrict with their leaders and the good teachrs
        </p>
        </div>
        <button className='btn-3'>Read More</button>
    </div>
  )
}

export default News
