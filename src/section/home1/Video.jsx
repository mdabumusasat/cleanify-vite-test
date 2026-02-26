import React, { useState } from "react";
import ModalVideo from "react-modal-video";
import videoBg from "../../assets/images/background/video1.jpg";

const VideoSection = () => {
  const [isOpen, setOpen] = useState(false);

  return (
    <>
    <section className="video-section">
        <div className="outer-box">
          <div className="bg-image bg">
            <img src={videoBg} alt="Video Background" />
          </div>
          <div className="video-box">
            <a
              onClick={() => setOpen(true)}
              className="play-now"
              type="button">
              <i className="icon fa-solid fa-play"></i>
              <span className="ripple"></span>
            </a>
            <h1 className="title">
              Watch Our Cleaning <br /> Experts in Action
            </h1>
          </div>
        </div>
    </section>
    <ModalVideo
        channel="youtube"
        autoplay
        isOpen={isOpen}
        videoId="Fvae8nxzVz4"
        onClose={() => setOpen(false)}
    />
    </>
  );
};

export default VideoSection;