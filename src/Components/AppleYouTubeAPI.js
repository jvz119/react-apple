import React,{useState, useEffect} from 'react'

function AppleYouTubeAPI() {
    let [apple, setApple]=useState([]);

    useEffect(()=>{
        // fetch(`https://www.googleapis.com/youtube/v3/search?key= ${process.env.REACT_APP_API_KEY}&channelId=${process.env.REACT_APP_CHANNEL_ID}&part=snippet&order=date&maxResults=9&type=video`)
           fetch(`https://www.googleapis.com/youtube/v3/search?key=${process.env.REACT_APP_API_KEY}&channelId=${process.env.REACT_APP_CHANNEL_ID}&part=snippet&order=date&maxResults=9&type=video`)
        .then((response)=> response.json())
        .then((data) =>setApple(data.items));
    }, []);
    //we arent insertung dependencies cuz w edont want our action to be dependent on an event
    // console.log(apple);
  return (
    <section className='youtubeVideosWrapper'>
        <div className='allVideosWrapper'>
            <div className='container'>
                <div className='row justify-content-center text-center'>
                    <div className='col-12'>
                        <div className='title-wrapper'>
                            <h1>LatestVideos</h1>
                            <br/>
                        </div>
                    </div>

                    {apple?.map((eachVideo, i)=>{
                        let vidId = eachVideo.id.videoId
                        let vidLink = `https://www.youtube.com/watch?v=${vidId}`
                        let videoWrapper = (
                         <div key={i} className='col-sm-12 col-md-6 col-lg-4'>
                            <div className='eachVideoWrapper'>
                            <div className='videoThumbnail'>
                                <a href={vidLink} target='_blank' rel='noreferrer'>
                                    <img src={eachVideo.snippet.thumbnails.high.url} alt='thumbnails'
                                    />
                                </a>
                            </div>
                            <div className='videoInfoWrapper'>
                            <div className='videoTitle'>
                                <a href={vidLink} target='_blank' rel ="noreferrer">
                                    {eachVideo.snippet.title}
                                </a>
                            </div>
                            <div className='videoDesc'>
                                {eachVideo.snippet.description}
                            </div>
                            </div>
                            </div>
                         </div>   
                        );
                        return videoWrapper;
                        })};
                        
                </div>
            </div>
        </div>
    </section>
  );
}

export default AppleYouTubeAPI