Feature: ID card fallback selection
  Scenario: Primary ID card is available
    Given an active member
    And primary ID card information is available
    And fallback ID card information is available
    When ID card selection runs
    Then the primary image is selected

  Scenario: Fallback ID card information is available
    Given an active member
    And the primary ID card is unavailable
    And fallback ID card information is available
    When ID card selection runs
    Then the fallback information is selected

  Scenario: Neither ID card is available
    Given an active member
    And neither primary nor fallback ID card information is available
    When ID card selection runs
    Then the existing empty state is selected

  Scenario: Termed member experience is unchanged
    Given a termed member
    And primary ID card information is available
    And fallback ID card information is available
    When ID card selection runs
    Then selection is deferred to the existing termed-member experience
