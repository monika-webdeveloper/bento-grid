import Wrapper from "../assets/wrappers/ContentSchedule";
import schedulePosts from "../assets/images/illustration-schedule-posts.webp";

const ContentSchedule = () => {
  return (
    <Wrapper>
      <h2>Schedule to social media</h2>
      <div className='illustration-container'>
        <img src={schedulePosts} alt='schedule posts' />
      </div>
      <div className='paragraph-container'>
        <p>
          Optimize post timings to publish content at the perfect time for your
          audience.
        </p>
      </div>
    </Wrapper>
  );
};
export default ContentSchedule;
