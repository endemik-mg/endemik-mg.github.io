export const profileUrl = slug => 'https://neprimateconservancy.org/' + slug + '/';

export function ProfileArrow() {
  return (
    <>
      <svg className="profile-arrow" aria-hidden="true" viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 13 13 3M3 3h10v10" />
      </svg>
      <span className="sr-only">Opens in a new tab</span>
    </>
  );
}
