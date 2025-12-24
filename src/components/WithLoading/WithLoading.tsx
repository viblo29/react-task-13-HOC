
function WithLoading(Component: any) {
  return function LoadingComponent({ isLoading, ...props }: any) {
    if (isLoading) {
      return (
        <div className="flex justify-center items-center p-10">
            <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      );
    }

    return <Component {...props} />;
  };
}

export default WithLoading;