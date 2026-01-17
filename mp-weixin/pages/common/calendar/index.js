Page({
  data: {
    months: [],
    startDate: null,
    endDate: null
  },

  onLoad(options) {
    if (options.startDate) {
      this.setData({ startDate: options.startDate });
    }
    if (options.endDate) {
      this.setData({ endDate: options.endDate });
    }
    this.initCalendar();
  },

  initCalendar() {
    const today = new Date();
    const months = [];
    
    // Generate next 6 months
    for (let i = 0; i < 6; i++) {
      const year = today.getFullYear();
      const month = today.getMonth() + i;
      const date = new Date(year, month, 1);
      
      months.push(this.generateMonthData(date.getFullYear(), date.getMonth()));
    }
    
    this.setData({ months });
  },

  generateMonthData(year, month) {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const days = [];
    // Empty slots
    for (let i = 0; i < firstDay; i++) {
      days.push({ type: 'empty' });
    }
    
    // Days
    const todayStr = this.formatDate(new Date());
    for (let i = 1; i <= daysInMonth; i++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
      const isToday = dateStr === todayStr;
      
      let type = 'normal';
      let isStart = false;
      let isEnd = false;
      let isRange = false;

      if (this.data.startDate === dateStr) isStart = true;
      if (this.data.endDate === dateStr) isEnd = true;
      if (this.data.startDate && this.data.endDate && dateStr > this.data.startDate && dateStr < this.data.endDate) {
        isRange = true;
      }

      days.push({
        day: i,
        dateStr,
        type,
        isToday,
        isStart,
        isEnd,
        isRange,
        disabled: dateStr < todayStr // Disable past dates
      });
    }
    
    return {
      year,
      month: month + 1,
      days
    };
  },

  formatDate(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  },

  onDayTap(e) {
    const { date, disabled } = e.currentTarget.dataset;
    if (disabled) return;

    let { startDate, endDate } = this.data;

    if (!startDate || (startDate && endDate)) {
      // Start new selection
      startDate = date;
      endDate = null;
    } else {
      // Select end date
      if (date < startDate) {
        startDate = date;
      } else if (date > startDate) {
        endDate = date;
      } else {
        // Same day, ignore or allow single day (usually hotel needs 1 night)
        return; 
      }
    }

    this.setData({ startDate, endDate });
    this.refreshCalendarView();
    
    if (startDate && endDate) {
       // Optional: Auto close or wait for confirm
    }
  },

  refreshCalendarView() {
     // Re-generate months to update styles
     // For performance, we should update only changed items, but for simplicity here we re-init or re-map
     // Let's just update the `months` data in place by mapping
     const newMonths = this.data.months.map(m => {
        const newDays = m.days.map(d => {
           if (d.type === 'empty') return d;
           
           let isStart = false;
           let isEnd = false;
           let isRange = false;
           
           if (this.data.startDate === d.dateStr) isStart = true;
           if (this.data.endDate === d.dateStr) isEnd = true;
           if (this.data.startDate && this.data.endDate && d.dateStr > this.data.startDate && d.dateStr < this.data.endDate) {
             isRange = true;
           }
           
           return { ...d, isStart, isEnd, isRange };
        });
        return { ...m, days: newDays };
     });
     
     this.setData({ months: newMonths });
  },

  confirmDate() {
    if (!this.data.startDate || !this.data.endDate) {
      wx.showToast({ title: '请选择离店日期', icon: 'none' });
      return;
    }
    
    // Pass back data
    const pages = getCurrentPages();
    const prevPage = pages[pages.length - 2];
    if (prevPage) {
      prevPage.setData({
        checkInValue: this.data.startDate,
        checkOutValue: this.data.endDate,
        checkInDate: this.formatDisplay(this.data.startDate),
        checkOutDate: this.formatDisplay(this.data.endDate)
      });
    }
    wx.navigateBack();
  },

  formatDisplay(dateStr) {
     const date = new Date(dateStr);
     return `${date.getMonth() + 1}月${date.getDate()}日`;
  }
});
