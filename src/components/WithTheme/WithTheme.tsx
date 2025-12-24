
function WithTheme(Component: any) {
  return function ThemeComponent({ theme, ...props }: any) {
    const themeClass = theme === "dark" ? "bg-black text-white" : "bg-white text-black";
    return (
      <div className={`${themeClass} p-5 border rounded-lg m-2`}>
        <Component {...props} />
      </div>
    );
  };
}

export default WithTheme;