import stars from "../assets/images/illustration-five-stars.webp";
import Wrapper from "../assets/wrappers/ContentSocialmedia";

const ContentSocialMedia = () => {
  return (
    <Wrapper>
      <div className='title-container'>
        <h1>
          Social Media <span>10x</span> <i>Faster</i> with AI
        </h1>
      </div>
      {/* review */}
      <div className='review'>
        {/* stars */}
        <div className='stars-container'>
          <img src={stars} alt='stars' />
        </div>
        <p>Over 4,000 5-star reviews</p>
      </div>
    </Wrapper>
  );
};
export default ContentSocialMedia;
