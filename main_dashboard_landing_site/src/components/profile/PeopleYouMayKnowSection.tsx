import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { PeopleYouMayKnowSectionProps } from '@/types/user'



export const PeopleYouMayKnowSection: React.FC<PeopleYouMayKnowSectionProps> = ({ people }) => {
  const [following, setFollowing] = useState<{ [key: string]: boolean }>({});
  const router = useRouter();

  const handleFollowToggle = (personId: string) => {
    setFollowing((prev) => ({ ...prev, [personId]: !prev[personId] }));
  };

  const navigateToUserProfile = (personId: string) => {
    router.push(`/profile/${personId}`);
  };

  // @ts-ignore
    return (
        <div className="cardStyle p-[15px] lg:p-[20px] space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-medium text-blue-500">People you may know</h2>
      </div>
      <div className="space-y-4">
        {people.map((person) => (
          <div 
            key={person.id} 
            className="flex items-center gap-3 rounded-xl transition-colors group"
            onClick={() => navigateToUserProfile(person.id)}
          >
            <div className="w-12 h-12 rounded-full bg-gray-100 overflow-hidden border-2 border-transparent group-hover:border-blue-200 transition-all">
              <img
                src={person.image ? person.image : '/image-off.svg'}
                alt={person.name}
                width={48}
                height={48}
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-medium text-gray-900 leading-tight">{person.name}</h4>
              <p className="text-xs text-gray-800 leading-tight">{person.title}</p>
              <p className="text-xs text-gray-600 leading-tight">{person.mutualConnections} mutual connections</p>
            </div>
            {following[person.id] ? (
              <button className="text-xs font-medium text-blue-600 bg-transparent" onClick={(e) => { e.stopPropagation(); handleFollowToggle(person.id); }}>
                Following
              </button>
            ) : (
              <button className="text-xs font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100 hover:border-blue-200 transition-all duration-300 ease-in-out transform hover:scale-105 group" onClick={(e) => { e.stopPropagation(); handleFollowToggle(person.id); }}>
                Follow
              </button>
            )}
          </div>
        ))}
      </div>
      <button className="w-full text-blue-600 hover:bg-blue-50 rounded-xl py-2 text-sm font-medium transition-colors">
        Show More
      </button>
    </div>
  )
}
