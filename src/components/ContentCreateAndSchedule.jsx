import Wrapper from "../assets/wrappers/ContentCreateAndSchedule";
import post from "../assets/images/illustration-create-post.webp";

const ContentCreateAndSchedule = () => {
  return (
    <Wrapper>
      <div className='title-container'>
        <h2>
          Create and schedule content <span>quicker</span>
        </h2>
      </div>
      <div className='image-container'>
        <img src={post} alt='post' />
      </div>
    </Wrapper>
  );
};
export default ContentCreateAndSchedule;
