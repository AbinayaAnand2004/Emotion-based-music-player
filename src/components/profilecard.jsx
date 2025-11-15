import React, { useMemo } from 'react';
import { FaUser, FaArrowLeft } from 'react-icons/fa'; 

const DEFAULT_BEHIND_GRADIENT =
  'radial-gradient(farthest-side circle at 50% 50%, hsla(266,100%,90%,0.5) 4%, hsla(266,50%,80%,0.3) 50%, hsla(266,0%,60%,0) 100%)';

const DEFAULT_INNER_GRADIENT = 'linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)';

const ProfileCard = ({
  name = 'Aswin',
  email = 'aswin123@gmail.com',
  showBehindGradient = true,
  onEditProfile = () => {},
  goBack = () => {}, 
}) => {
  const cardStyle = useMemo(
    () => ({
      '--behind-gradient': showBehindGradient ? DEFAULT_BEHIND_GRADIENT : 'none',
      '--inner-gradient': DEFAULT_INNER_GRADIENT,
    }),
    [showBehindGradient]
  );

  return (
    <div
      className="relative w-[300px] max-w-full rounded-2xl overflow-hidden shadow-2xl p-6 flex flex-col items-center justify-center bg-gray-800"
      style={{ backgroundImage: 'var(--inner-gradient)', ...cardStyle }}
    >
      
      <button
        onClick={goBack}
        className="self-start mb-4 flex items-center gap-2 text-white/80 hover:text-white font-semibold"
      >
        <FaArrowLeft /> Back
      </button>

      
      <FaUser className="text-white text-6xl mb-4" />

      
      <h1 className="text-2xl font-bold text-white mb-2">{name}</h1>

      
      <p className="text-white/70 text-sm mb-6">{email}</p>

      
      <button
        onClick={onEditProfile}
        className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-md transition-colors"
      >
        Edit Profile
      </button>
    </div>
  );
};

export default React.memo(ProfileCard);
