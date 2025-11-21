import React from 'react';
import Icon from '../../../components/AppIcon';

const SocialLoginButton = ({ provider, icon, onClick, disabled }) => {
  const providerColors = {
    google: 'hover:bg-red-50 dark:hover:bg-red-950/20 border-red-200 dark:border-red-800',
    facebook: 'hover:bg-blue-50 dark:hover:bg-blue-950/20 border-blue-200 dark:border-blue-800'
  };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`w-full flex items-center justify-center gap-3 px-6 py-3 rounded-lg border-2 transition-all duration-200 ${providerColors?.[provider]} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      aria-label={`Login with ${provider}`}
    >
      <Icon name={icon} size={20} />
      <span className="font-medium text-foreground">Continue with {provider}</span>
    </button>
  );
};

export default SocialLoginButton;