import { parseRouteIntent } from '../lib/routeParser';
import { getCrowdLevel } from '../lib/crowdSimulator';

describe('Route Parser and Crowd Simulator Tests', () => {
  describe('parseRouteIntent', () => {
    it('returns from and to for "Guide me from Registration to Hall A"', () => {
      const result = parseRouteIntent("Guide me from Registration to Hall A");
      expect(result).toEqual({ from: "Registration Desk", to: "Workshop Hall A" });
    });

    it('returns from and to for "How do I reach food court from main gate"', () => {
      const result = parseRouteIntent("How do I reach food court from main gate");
      expect(result).toEqual({ from: "Main Gate", to: "Food Court" });
    });

    it('returns null for "hello world"', () => {
      const result = parseRouteIntent("hello world");
      expect(result).toBeNull();
    });

    it('returns from and to for "navigate from exit to first aid"', () => {
      const result = parseRouteIntent("navigate from exit to first aid");
      expect(result).toEqual({ from: "Exit", to: "First Aid" });
    });
  });

  describe('getCrowdLevel', () => {
    it('returns level High for "Food Court"', () => {
      const crowd = getCrowdLevel("Food Court");
      expect(crowd.level).toBe("High");
    });

    it('returns level Low for "First Aid"', () => {
      const crowd = getCrowdLevel("First Aid");
      expect(crowd.level).toBe("Low");
    });
  });

  describe('Input sanitization logic (utility)', () => {
    it('strips HTML tags correctly (simulating ChatInterface logic)', () => {
      const input = "<script>alert('xss')</script> Hello <b>world</b>";
      const sanitized = input.replace(/<[^>]*>?/gm, "").trim();
      expect(sanitized).toBe("alert('xss') Hello world");
    });
  });
});
