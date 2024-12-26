import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const HomeGameIntroductionVideo = () => {
  return (
    <div className="h-auto md:flex-1">
      <video
        autoPlay
        playsInline
        loop
        muted
        className="h-full w-full rounded-lg border-[2px] border-solid border-[#FFF1BE] object-cover"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/video-introduction.mp4`}
      ></video>
    </div>
  );
};

export default HomeGameIntroductionVideo;
