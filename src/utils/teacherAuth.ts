const TEACHER_SESSION_KEY = 'ingilizceakademi_teacher_session_v1';

// 4-digit teacher access PIN
export const TEACHER_ACCESS_CODE = '1923';

export function isTeacherSessionActive(): boolean {
  try {
    return window.sessionStorage.getItem(TEACHER_SESSION_KEY) === 'active';
  } catch {
    return false;
  }
}

export function verifyTeacherCode(inputCode: string): boolean {
  return inputCode.trim() === TEACHER_ACCESS_CODE;
}

export function startTeacherSession(): void {
  try {
    window.sessionStorage.setItem(TEACHER_SESSION_KEY, 'active');
  } catch {
    // ignore storage restriction errors
  }
}

export function clearTeacherSession(): void {
  try {
    window.sessionStorage.removeItem(TEACHER_SESSION_KEY);
  } catch {
    // ignore storage restriction errors
  }
}
