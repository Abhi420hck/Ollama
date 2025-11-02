import {useRef, useState} from 'react'
import { useNavigate, Routes, Route } from "react-router-dom";
import { color, motion } from 'motion/react';
import { VscHome, VscFeedback, VscDesktopDownload, VscCopilot } from 'react-icons/vsc';
import Hero from '../Components/Hero/Hero.jsx';
import Nav from '../Components/DownNav/Nav.jsx';
import Threads from '../Components/Thread/Threads.jsx';
import VariableProximity from '../Components/VariableProximity/VariableProximity.jsx';
import Particles from '../Components/Particles/Particles.jsx';
import ChromaGrid from '../Components/ChromaGrid/ChromaGrid.jsx';
import Plasma from '../Components/Plasma/Plasma.jsx';
import TextType from '../Components/TextType/TexType.jsx';
import Stepper, { Step as StepperStep } from './components/Stepper.jsx';
import Hyperspeed from './components/Hyperspeed.jsx';
import Chatbot from './components/Chatbot.jsx';

const Home = () => {
  const navigate = useNavigate();
  const ChatRef = useRef('null');
  const DocRef = useRef('null');
  const ContactRef = useRef('null');
  const items = [
    { icon: <VscHome size={18} color="white" />, label: 'Home', onClick: () => {
      navigate("/"); // navigates to home page ("/")
      window.scrollTo({
        top:0,
        behavior: "smooth"
      });
    }},

    { icon: <VscFeedback size={18} color="white" />, label: 'Chat', onClick: () => {
      navigate("/"); // navigates to home page ("/")
      ChatRef.current.scrollIntoView({
        block:"start",
        behavior: "smooth" // smooth scroll to top
      });
    }},
    { icon: <VscDesktopDownload size={18} color="white" />, label: 'Documentation', onClick: () => {
      DocRef.current.scrollIntoView({
        block:"start",
        behavior:"smooth"
      });
    }},
    { icon: <VscCopilot size={18} color="white" />, label: 'Contact Us', onClick: () => {
      ContactRef.current.scrollIntoView({
        block:"start",
        behavior:"smooth"
      });
    }},
  ];
  const containerRef = useRef(null);
  const [name, setName] = useState('');
  const ChromaItems = [
  {
    image: "https://aitoolstoknow.com/wp-content/uploads/2024/02/best-ai-math-solvers.webp",
    title: "Math Helper",
    subtitle: "Optimized Explanation",
    handle: "@Math",
    borderColor: "#3B82F6",
    gradient: "linear-gradient(145deg, #3B82F6, #000)",
    url: "https://github.com/sarahjohnson"
  },
  {
    image: "https://img.freepik.com/premium-photo/futuristic-robot-artificial-intelligence-huminoid-ai-programming-coding_31965-263556.jpg",
    title: "Code Helper",
    subtitle: "With Coding Tasks",
    handle: "@Coding",
    borderColor: "#10B981",
    gradient: "linear-gradient(180deg, #10B981, #000)",
    url: "https://linkedin.com/in/mikechen"
  },
  {
    image: "https://www.iamdave.ai/wp-content/uploads/2024/08/Blog_A1-Whyconvoisimp.webp",
    title: "Helps Communicate",
    subtitle: "Talk To Bot",
    handle: "@Communication",
    borderColor: "#10B981",
    gradient: "linear-gradient(180deg, #10B981, #000)",
    url: "https://linkedin.com/in/mikechen"
  }
];
  return(
    <div className='bg-black'>
      <Hero/>

      <div ref={containerRef} style={{ position: 'relative', width: '100%', height: '100vh' }}>
        <Threads
          amplitude={1}
          distance={0}
          enableMouseInteraction={true}
        />
        <VariableProximity
          label={'An Optimized Prompt For You Includes Choiced Learning Styles'}
          className={'variable-proximity-demo'}
          fromFontVariationSettings="'wght' 400, 'opsz' 9"
          toFontVariationSettings="'wght' 1000, 'opsz' 40"
          containerRef={containerRef}
          radius={200}
          falloff='gaussian'
          style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: 'white' }}
        />
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          style={{
            position: 'absolute',
            top: '70%',
            left: '45%',
            transform: 'translate(-50%, -50%)',
            padding: '12px 24px',
            backgroundColor: 'transparent',
            color: 'white',
            border: '2px solid white',
            borderRadius: '8px',
            fontSize: '1.2rem',
            cursor: 'pointer',
            zIndex: 5
          }}
          onClick={() => {
            ChatRef.current.scrollIntoView({
              block:"start",
              behavior: "smooth" // smooth scroll to top
            });
          }}
        >
          Get Started
        </motion.button>
        <div ref={ChatRef} style={{ width: '100%', height: '100vh', position: 'relative' }}>
          <Particles
            particleColors={['#ffffffff', '#2787d5d7']}
            particleCount={1000}
            particleSpread={10}
            speed={0.3}
            particleBaseSize={50}
            moveParticlesOnHover={true}
            alphaParticles={false}
            disableRotation={false}
          />
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' , zIndex:10}}>
            <ChromaGrid
              items={ChromaItems}
              radius={300}
              damping={0.45}
              fadeOut={0.6}
              ease="power3.out"
              onClick={(item) => navigate('/chat', { state: { subject: item.title } })}
            />
          </div>
        </div>
        <div ref={DocRef} style={{ width: '100%', height: '100vh', position: 'relative' }}>
          <Plasma
            activeColor='#ffffff'
            baseColor='#000000ff'
            speed={0.6}
            dotSize={5}
            direction="forward"
            scale={1}
            opacity={0.8}
            mouseInteractive={true}
          />
          <div style={{position: 'absolute', top: '15%', left: '50%', transform: 'translate(-50%, -50%)' , zIndex:10}}>
            <TextType
              text={["DON'T KNOW HOW TO USE?","START READING DESCRIPTON",]}
              typingSpeed={75}
              pauseDuration={1500}
              showCursor={true}
              cursorCharacter="|"
              style={{fontSize:'3rem'}}
            />
          </div>
          <div style={{position: 'absolute', top: '60%', left: '50%', transform: 'translate(-50%, -50%)', width: '90%', zIndex:10}}>
            <Stepper
              initialStep={1}
              onStepChange={(step) => {
                console.log(step);
              }}
              onFinalStepCompleted={() => console.log("All steps completed!")}
              backButtonText="Previous"
              nextButtonText="Next"
            >
              <StepperStep >
                <h2 style={{ color: 'white', fontSize: '1.5rem', textAlign: 'center' }}>Welcome to the Documentation</h2>
                <p style={{ color: 'white', fontSize: '1.5rem', textAlign: 'center' }}>Check out the next step!</p>
              </StepperStep>
              <StepperStep style={{ color: 'white', fontSize: '1.5rem', textAlign: 'center' }}>
                <h2 style={{ color: 'white', fontSize: '1.5rem', textAlign: 'center' }}>Step 1</h2>
                <p style={{ color: 'white', fontSize: '1.5rem', textAlign: 'center' }}>Select Way Of Teaching (e.g., funny, friend, expert, etc.)</p>
              </StepperStep>
              <StepperStep style={{ color: 'white', fontSize: '1.5rem', textAlign: 'center' }}>
                <h2 style={{ color: 'white', fontSize: '1.5rem', textAlign: 'center' }}>Step 2</h2>
                <p style={{ color: 'white', fontSize: '1.5rem', textAlign: 'center' }}>Select the length of response you want (e.g., short, very short, long, etc.)</p>
              </StepperStep>
              <StepperStep style={{ color: 'white', fontSize: '1.5rem', textAlign: 'center' }}>
                <h2 style={{ color: 'white', fontSize: '1.5rem', textAlign: 'center' }}>Step 3</h2>
                <p style={{ color: 'white', fontSize: '1.5rem', textAlign: 'center' }}>Finally, enter your query and click the submit button.</p>
              </StepperStep>
            </Stepper>
          </div>
          <div ref={ContactRef} style={{ width: '100%', height: '100vh', position: 'relative' }}>
            <Hyperspeed
              effectOptions={{
                onSpeedUp: () => { },
                onSlowDown: () => { },
                distortion: 'turbulentDistortion',
                length: 400,
                roadWidth: 10,
                islandWidth: 2,
                lanesPerRoad: 4,
                fov: 90,
                fovSpeedUp: 150,
                speedUp: 2,
                carLightsFade: 0.4,
                totalSideLightSticks: 20,
                lightPairsPerRoadWay: 40,
                shoulderLinesWidthPercentage: 0.05,
                brokenLinesWidthPercentage: 0.1,
                brokenLinesLengthPercentage: 0.5,
                lightStickWidth: [0.12, 0.5],
                lightStickHeight: [1.3, 1.7],
                movingAwaySpeed: [60, 80],
                movingCloserSpeed: [-120, -160],
                carLightsLength: [400 * 0.03, 400 * 0.2],
                carLightsRadius: [0.05, 0.14],
                carWidthPercentage: [0.3, 0.5],
                carShiftX: [-0.8, 0.8],
                carFloorSeparation: [0, 5],
                colors: {
                  roadColor: 0x080808,
                  islandColor: 0x0a0a0a,
                  background: 0x000000,
                  shoulderLines: 0xFFFFFF,
                  brokenLines: 0xFFFFFF,
                  leftCars: [0xD856BF, 0x6750A2, 0xC247AC],
                  rightCars: [0x03B3C3, 0x0E5EA5, 0x324555],
                  sticks: 0x03B3C3,
                }
              }}
            />
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10
            }}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                style={{
                  width: '90%',
                  maxWidth: '500px',
                  padding: '2rem',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: '20px',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                  color: 'white',
                  fontFamily: 'Arial, sans-serif'
                }}
              >
                <motion.h2
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  style={{ textAlign: 'center', marginBottom: '1.5rem', fontSize: '2rem' }}
                >
                  Contact Us
                </motion.h2>
                <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <motion.input
                    type="text"
                    placeholder="Your Name"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    style={{
                      padding: '0.75rem',
                      border: 'none',
                      borderRadius: '10px',
                      background: 'rgba(255, 255, 255, 0.1)',
                      backdropFilter: 'blur(10px)',
                      color: 'white',
                      fontSize: '1rem',
                      outline: 'none',
                      textAlign: 'center'
                    }}
                  />
                  <motion.input
                    type="email"
                    placeholder="Your Email"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    style={{
                      padding: '0.75rem',
                      border: 'none',
                      borderRadius: '10px',
                      background: 'rgba(255, 255, 255, 0.1)',
                      backdropFilter: 'blur(10px)',
                      color: 'white',
                      fontSize: '1rem',
                      outline: 'none',
                      textAlign: 'center'
                    }}
                  />
                  <motion.textarea
                    placeholder="Your Message"
                    rows="5"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                    style={{
                      padding: '0.75rem',
                      border: 'none',
                      borderRadius: '10px',
                      background: 'rgba(255, 255, 255, 0.1)',
                      backdropFilter: 'blur(10px)',
                      color: 'white',
                      fontSize: '1rem',
                      outline: 'none',
                      resize: 'none',
                      textAlign: 'center'
                    }}
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(255, 255, 255, 0.5)' }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    style={{
                      padding: '0.75rem 1.5rem',
                      border: 'none',
                      borderRadius: '10px',
                      background: 'linear-gradient(45deg, #5227FF, #D856BF)',
                      color: 'white',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      marginTop: '1rem'
                    }}
                  >
                    Send Message
                  </motion.button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </div>



        <Nav
        items={items}
        distance={200}
        panelHeight={68}
        dockHeight={256}
        baseItemSize={50}
        magnification={100}
        style={{zIndex:-999}}
      />
    </div>
  )
}

export default function App(){
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/chat" element={<Chatbot />} />
    </Routes>
  );
}
