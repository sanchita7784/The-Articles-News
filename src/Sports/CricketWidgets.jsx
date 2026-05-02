import React from 'react';
import SportsNewsSection from './StoriesSlider';
import IplNewsSection from './IPLNewsSection';
import LatestVideosSection from './LatestVideoSection';
import CricketNewsSection from './CricketNewsSection';
import PhotoGallerySection from './CricketPhotoGallery';
import KabaddiNewsSection from './KabbadiNewsSection';
import WebStoriesSection from './WebStoriesSection';
import OlympicsNewsSection from './OlympicNewsSection';
import Footer from '../Components/Footer';
const CricketWidget = () => {
  const matches = [
    {
      id: 1,
      title: "Zimbabwe in Bangladesh",
      count: "1st Test",
      teamA: {
        name: "BAN",
        flag: "https://cdn.abplive.com/cricket-flags/bangladesh.svg",
        score: "191/10",
        overs: "61.0 ov"
      },
      teamB: {
        name: "ZIM",
        flag: "https://cdn.abplive.com/cricket-flags/zimbabwe.svg",
        score: "129/4",
        overs: "36.4 ov"
      },
      status: "2nd Inning",
      liveStatus: "Live",
      detail: "Zimbabwe trail Bangladesh by 62 runs with 6 wickets remaining",
      link: "https://www.abplive.com/sports/cricket/live-score/fullscorecard/bangladesh-vs-zimbabwe-226698c"
    },
    {
      id: 2,
      title: "Rothesay County Championship",
      count: "Division 2",
      teamA: {
        name: "DER",
        flag: "https://cdn.abplive.com/cricket-flags/derbyshire.svg",
        score: "307/10",
        overs: "202/3"
      },
      teamB: {
        name: "NOR",
        flag: "https://cdn.abplive.com/cricket-flags/northamptonshire.svg",
        score: "500/8",
        overs: "112.0 ov"
      },
      status: "3rd Inning",
      liveStatus: "Live",
      detail: "Derbyshire lead Northamptonshire by 9 runs with 7 wickets remaining",
      link: "https://www.abplive.com/sports/cricket/live-score/fullscorecard/derbyshire-vs-northamptonshire-225651c"
    },
    {
      id: 3,
      title: "Rothesay County Championship",
      count: "Division 1",
      teamA: {
        name: "YOR",
        flag: "https://cdn.abplive.com/cricket-flags/yorkshire.svg",
        score: "307/10",
        overs: "132/4"
      },
      teamB: {
        name: "DUR",
        flag: "https://cdn.abplive.com/cricket-flags/durham.svg",
        score: "427/10",
        overs: "106.2 ov"
      },
      status: "3rd Inning",
      liveStatus: "Live",
      detail: "Yorkshire lead Durham by 12 runs with 6 wickets remaining",
      link: "https://www.abplive.com/sports/cricket/live-score/fullscorecard/durham-vs-yorkshire-225652c"
    },
    {
      id: 4,
      title: "North American Cup",
      count: "4th Match",
      teamA: {
        name: "BER",
        flag: "https://cdn.abplive.com/cricket-flags/bermuda.svg",
        score: "137/5",
        overs: "20.0 ov"
      },
      teamB: {
        name: "CYM",
        flag: "https://cdn.abplive.com/cricket-flags/cayman-islands.svg",
        score: "107/8",
        overs: "20.0 ov"
      },
      status: "21 Apr • 01:00 AM",
      liveStatus: "Result",
      detail: "Bermuda win by 30 runs",
      link: "https://www.abplive.com/sports/cricket/live-score/fullscorecard/cayman-islands-vs-bermuda-227596c"
    },
    {
      id: 5,
      title: "Tata Indian Premier League",
      count: "",
      teamA: {
        name: "KKR",
        flag: "https://cdn.abplive.com/cricket-flags/kolkata-knight-riders.svg"
      },
      teamB: {
        name: "GT",
        flag: "https://cdn.abplive.com/cricket-flags/gujarat-titans.svg"
      },
      status: "",
      upcomingDate: "21 Apr 2025",
      time: "07:30 PM",
      liveStatus: "Soon",
      detail: "Eden Gardens",
      link: "https://www.abplive.com/sports/cricket/schedules"
    }
  ];

  return (
    <>
    <div className="max-w-full overflow-hidden px-4 py-6 bg-white mt-10">
      <div className="relative">
        <div className="flex overflow-x-auto pb-4 space-x-5 snap-x snap-mandatory scrollbar-hide">
          {matches.map((match) => (
            <div key={match.id} className="flex-shrink-0 w-64 sm:w-72 md:w-80 snap-center">
              <a href={match.link} className="block rounded-lg shadow-md overflow-hidden bg-white hover:shadow-lg transition-shadow duration-300">
                <div className="p-4">
                  <div className="text-sm font-semibold text-gray-800">{match.title}</div>
                  <div className="text-xs text-gray-500 mb-3">{match.count}</div>
                  
                  <div className="flex items-center justify-between">
                    {/* Team A */}
                    <div className="flex flex-col items-center w-1/4">
                      <div className="w-8 h-8 mb-1">
                        <img 
                          src={match.teamA.flag} 
                          alt={match.teamA.name} 
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://cdn.abplive.com/cricket-flags/default-flag.svg";
                          }}
                        />
                      </div>
                      <div className="text-xs font-medium text-gray-700">{match.teamA.name}</div>
                    </div>
                    
                    {/* Match Info */}
                    <div className="w-2/4 px-2">
                      {match.upcomingDate ? (
                        <>
                          <div className="text-xs text-center text-gray-500">{match.upcomingDate}</div>
                          <div className="text-xs text-center font-medium text-gray-700">{match.time}</div>
                        </>
                      ) : (
                        <>
                          <div className="text-xs text-center text-gray-500 mb-1">{match.status}</div>
                          <div className="space-y-1">
                            <div className="text-xs text-center">
                              <span className="font-medium">{match.teamA.score}</span>
                              {match.teamA.overs && <span className="text-gray-500 ml-1">({match.teamA.overs})</span>}
                            </div>
                            <div className="text-xs text-center">
                              <span className="font-medium">{match.teamB.score}</span>
                              {match.teamB.overs && <span className="text-gray-500 ml-1">({match.teamB.overs})</span>}
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                    
                    {/* Team B */}
                    <div className="flex flex-col items-center w-1/4">
                      <div className="w-8 h-8 mb-1">
                        <img 
                          src={match.teamB.flag} 
                          alt={match.teamB.name} 
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://cdn.abplive.com/cricket-flags/default-flag.svg";
                          }}
                        />
                      </div>
                      <div className="text-xs font-medium text-gray-700">{match.teamB.name}</div>
                    </div>
                  </div>
                </div>
                
                <div className="px-4 py-3 border-t border-gray-100">
                  <div className="flex items-center">
                    <span className={`inline-block w-10 text-center text-xs font-medium rounded-full py-1 px-2 mr-2 ${
                      match.liveStatus === "Live" ? "bg-red-100 text-red-600" :
                      match.liveStatus === "Result" ? "bg-green-100 text-green-600" :
                      "bg-blue-100 text-blue-600"
                    }`}>
                      {match.liveStatus}
                    </span>
                    <span className={`text-xs ${
                      match.liveStatus === "Live" ? "text-red-600" :
                      match.liveStatus === "Result" ? "text-green-600" :
                      "text-blue-600"
                    }`}>
                      {match.detail}
                    </span>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
    <SportsNewsSection/>
    <IplNewsSection/>
    <LatestVideosSection/>
    <CricketNewsSection/>
    <PhotoGallerySection/>
    <KabaddiNewsSection/>
    <WebStoriesSection/>
    <OlympicsNewsSection/>
    <Footer/>
    </>
  );
};

export default CricketWidget;