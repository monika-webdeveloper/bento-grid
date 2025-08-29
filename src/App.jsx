import Wrapper from "./assets/wrappers/MainContainer";
import {
  ContentCreateAndSchedule,
  ContentGrowFollowers,
  ContentInner,
  ContentPercent,
  ContentSchedule,
  ContentSocialMedia,
  ContentWrite,
} from "./components/";

function App() {
  return (
    <Wrapper>
      {/* content group 1 */}
      <article className='content-group-1'>
        <div className='container'>
          <ContentSocialMedia />
          <ContentInner />
          <ContentSchedule />
        </div>
      </article>
      {/* content group 2 */}
      <article className='content-group-2'>
        <ContentGrowFollowers />
        <ContentPercent />
      </article>
      {/* content group 3 */}
      <article className='content-group-3'>
        <ContentCreateAndSchedule />
        <ContentWrite />
      </article>
    </Wrapper>
  );
}

export default App;
