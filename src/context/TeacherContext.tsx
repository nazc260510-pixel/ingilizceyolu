import { createContext, useContext, type ReactNode } from 'react';

interface TeacherContextValue {
  isTeacher: boolean;
}

const TeacherContext = createContext<TeacherContextValue>({ isTeacher: false });

export function TeacherProvider({
  isTeacher,
  children,
}: {
  isTeacher: boolean;
  children: ReactNode;
}) {
  return (
    <TeacherContext.Provider value={{ isTeacher }}>
      {children}
    </TeacherContext.Provider>
  );
}

export function useTeacherMode(): TeacherContextValue {
  return useContext(TeacherContext);
}
