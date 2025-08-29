import growFollowers from "../assets/images/illustration-grow-followers.webp";
import Wrapper from "../assets/wrappers/ContentGrowFollowers";

const ContentGrowFollowers = () => {
  return (
    <Wrapper>
      {/* illustration container */}
      <div className='illustration-container'>
        <img src={growFollowers} alt='followers' />
      </div>

      <h2>Grow followers with non-stop content.</h2>
    </Wrapper>
  );
};
export default ContentGrowFollowers;
