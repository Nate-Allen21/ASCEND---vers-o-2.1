package br.com.ascend.the_system.dto;

import java.util.List;

public record RoutineProfileRequest(
        String routineSummary,
        String primaryGoals,
        String currentPriorities,
        String primaryFocus,
        String routinePhase,
        String consistencyLevel,
        String studyFocus,
        String workFocus,
        String healthFocus,
        String projectFocus,
        String habitFocus,
        String obstacles,
        int availableMinutesPerDay,
        String energyPattern,
        String motivationStyle,
        String deepWorkPreference,
        String breakStyle,
        List<String> workoutDays,
        String bodyType,
        String trainingGoal,
        String trainingLevel,
        List<RoutineCalendarEventRequest> keyEvents
) {
}
