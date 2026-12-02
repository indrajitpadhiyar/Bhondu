import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { selectCurrentToken, setCredentials, setLoading } from '../../features/auth/authSlice.js';
import { useRefreshTokenSilentMutation } from '../../services/authApi.js';
import { userApi } from '../../services/userApi.js';

const PersistLogin = ({ children }) => {
  const token = useSelector(selectCurrentToken);
  const dispatch = useDispatch();
  const [refreshSilent] = useRefreshTokenSilentMutation();
  const [triggerGetProfile] = userApi.useLazyGetProfileQuery();

  useEffect(() => {
    let isMounted = true;

    const verifyRefreshToken = async () => {
      try {
        // Attempt silent refresh using HTTP Only cookie
        const refreshResult = await refreshSilent().unwrap();
        const newAccessToken = refreshResult.accessToken;

        if (!newAccessToken) {
          if (isMounted) {
            dispatch(setLoading(false));
          }
          return;
        }

        // Fetch User profile to fully reconstruct session
        const profileResult = await triggerGetProfile().unwrap();

        if (isMounted) {
          dispatch(
            setCredentials({
              user: profileResult.data.user,
              token: newAccessToken,
            })
          );
        }
      } catch {
        // Silent failure is fine: user is simply anonymous/unauthenticated
        if (isMounted) {
          dispatch(setLoading(false));
        }
      } finally {
        if (isMounted) {
          dispatch(setLoading(false));
        }
      }
    };

    // Only run verifyRefreshToken if token is missing
    if (!token) {
      verifyRefreshToken();
    } else {
      dispatch(setLoading(false));
    }

    return () => {
      isMounted = false;
    };
  }, [token, refreshSilent, triggerGetProfile, dispatch]);

  // Never block public storefront routes while silent refresh runs in the background.
  // ProtectedRoute and AdminRoute already wait on authSlice.isLoading when needed.
  return children || <Outlet />;
};

export default PersistLogin;
