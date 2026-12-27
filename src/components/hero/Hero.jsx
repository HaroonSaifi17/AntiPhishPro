import './Hero.css'
import myPhoto from '../../assets/hero-g3.jpg'
import { useNavigate } from 'react-router-dom'
function Hero() {
  const navigate = useNavigate()
  return (
    <>
      <div id='Home' className='main-hero-wpr'>
        <div className='hero-wpr'>
          <h2 className='hero-heading'>
            URL safety walkthrough
          </h2>
          <div className='search-wpr'>
            <div>
              <form className='search' onSubmit={event => {
                event.preventDefault()
                navigate('/results')
              }}>
                <span>
                  <input aria-label="Example URL" placeholder="https://example.org" type="url" required pattern="https?://.+" />
                </span>
                <button type="submit">Try demo</button>
              </form>
            </div>
          </div>
          <div className='hero-main'>
            <div>
              <h1>Look before you click</h1>
              <p>Check the spelling of the domain and who sent the link.
                This demo keeps the URL in your browser. It cannot verify whether a website is safe.</p>
            </div>
            <div>
              <img src={myPhoto} alt='' />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Hero
