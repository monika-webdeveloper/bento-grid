import multiplePlatforms from "../assets/images/illustration-multiple-platforms.webp";
import consistentSchedule from "../assets/images/illustration-consistent-schedule.webp";
import Wrapper from "../assets/wrappers/ContentInner";

const ContentInner = () => {
  return (
    <Wrapper>
      {/* content-Manage multiple */}
      <div className='left'>
        {/* illustrations */}
        <div className='illustrations-container'>
          <img src={multiplePlatforms} alt='multiple platforms' />
        </div>
        <h2>Manage multiple accounts and platforms.</h2>
      </div>
      {/* content-Maintain a consistent */}
      <div className='right'>
        <h2>Maintain a consistent posting schedule.</h2>
        {/* illustration */}
        <div className='illustration-container'>
          <img src={consistentSchedule} alt='consistent schedule' />
        </div>
      </div>
    </Wrapper>
  );
};
export default ContentInner;
